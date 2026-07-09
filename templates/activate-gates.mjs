#!/usr/bin/env node
/**
 * activate-gates.mjs — KÍCH HOẠT cổng chặn cho 1 app ĐANG CÓ, idempotent + an toàn.
 * Copy vào <app> các file gate từ templates/ và nối `verify` script, KHÔNG git init/commit
 * (tôn trọng rule "hỏi trước khi git init app khách" — bước git để người quyết).
 *
 * Chạy TỪ thư mục app:
 *     node ../templates/activate-gates.mjs           # thêm file còn thiếu (không ghi đè)
 *     node ../templates/activate-gates.mjs --force    # ghi đè cả file đã có
 *
 * Không phụ thuộc thư viện ngoài. In rõ đã làm gì + việc tay còn lại.
 */
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { existsSync, readFileSync, writeFileSync, copyFileSync, mkdirSync } from "node:fs";

const FORCE = process.argv.includes("--force");
const templates = dirname(fileURLToPath(import.meta.url));
const app = process.cwd();
const C = { g: "\x1b[32m", y: "\x1b[33m", dim: "\x1b[2m", b: "\x1b[1m", x: "\x1b[0m" };
const log = (s) => console.log(s);
const did = [];
const skip = [];

if (!existsSync(join(app, "package.json"))) {
  console.error(`${C.y}Không thấy package.json ở ${app} — chạy script này TỪ thư mục app.${C.x}`);
  process.exit(1);
}
// Parse package.json FAIL-FAST trước MỌI side-effect (nếu hỏng/JSONC → dừng ngay, không để app
// ở trạng thái nửa vời: verify.mjs đã copy nhưng package.json chưa nối script).
const pkgPath = join(app, "package.json");
const pkgRaw = readFileSync(pkgPath, "utf8");
let pkg;
try { pkg = JSON.parse(pkgRaw.replace(/^﻿/, "")); }
catch (e) {
  console.error(`${C.y}package.json KHÔNG phải JSON hợp lệ (${e.message}). Nếu là JSONC/có comment: tự thêm "verify": "node scripts/verify.mjs" vào "scripts" rồi chạy lại. Dừng để không tạo trạng thái nửa vời.${C.x}`);
  process.exit(1);
}
log(`\n${C.b}== activate-gates: ${app} ==${C.x}\n`);

// 1) scripts/verify.mjs
ensureDir(join(app, "scripts"));
copyInto("templates verify.mjs", join(templates, "verify.mjs"), join(app, "scripts", "verify.mjs"));

// 2) package.json: thêm "verify" — GIỮ nguyên indent/EOL/BOM gốc (script là template dùng lại,
//    tránh diff khổng lồ vì đổi 2-space↔4-space/tab/CRLF). File đã parse OK ở trên → không có comment để mất.
{
  pkg.scripts = pkg.scripts || {};
  if (!pkg.scripts.verify || FORCE) {
    pkg.scripts.verify = "node scripts/verify.mjs";
    const indent = (pkgRaw.match(/\n([ \t]+)"/) || [, "  "])[1]; // đơn vị thụt gốc
    const eol = pkgRaw.includes("\r\n") ? "\r\n" : "\n";           // EOL gốc
    const bom = pkgRaw.charCodeAt(0) === 0xfeff ? "﻿" : "";   // BOM gốc
    const trailing = /\n$/.test(pkgRaw) ? eol : "";
    const body = JSON.stringify(pkg, null, indent).replace(/\n/g, eol);
    writeFileSync(pkgPath, bom + body + trailing);
    did.push('package.json: thêm script "verify"');
  } else skip.push('package.json "verify" đã có');
}

// 3) .gitignore: đảm bảo chặn .env*/.dev.vars (đây là điều kiện tiên quyết trước git add)
ensureGitignore();

// 4) CI (luôn hợp — chỉ chạy verify)
ensureDir(join(app, ".github", "workflows"));
copyInto("ci.yml", join(templates, "ci.yml"), join(app, ".github", "workflows", "ci.yml"));

// 5) deploy.yml (template — app CŨ deploy khác, vd Netlify — cần chỉnh tay, xem RELEASE_AND_OPS.md)
copyInto("deploy.yml", join(templates, "deploy.yml"), join(app, ".github", "workflows", "deploy.yml"), true);

// ---- báo cáo ----
log("");
did.forEach((s) => log(`${C.g}+ ${s}${C.x}`));
skip.forEach((s) => log(`${C.dim}· ${s} (bỏ qua; --force để ghi đè)${C.x}`));
log(`\n${C.b}Việc tay còn lại:${C.x}`);
log(`  1) ${C.b}npm run verify${C.x} — sửa tới khi xanh gate bắt buộc.`);
log(`  2) Nếu app CHƯA git: HỎI chủ dự án trước, rồi \`git init -b main\`.`);
log(`     ${C.dim}KIỂM \`git status\`: .env.local/.dev.vars KHÔNG được nằm trong danh sách commit.${C.x}`);
log(`  3) Tạo repo GitHub → push → BẬT Branch protection main: require PR + require status check \`verify\` (tên JOB trong ci.yml, KHÔNG phải tên workflow \`ci\`).`);
log(`  4) deploy.yml là TEMPLATE — chỉnh cho đúng cách deploy thật của app (app cũ dùng Netlify thì sửa/bỏ).`);
log(`  5) App dữ liệu khách: thêm script db:backup:remote + test restore trước deploy production.\n`);

function ensureDir(d) { if (!existsSync(d)) { mkdirSync(d, { recursive: true }); } }

function copyInto(label, src, dest, note = false) {
  if (existsSync(dest) && !FORCE) { skip.push(`${label} đã có ở ${rel(dest)}`); return; }
  if (!existsSync(src)) { skip.push(`${label}: KHÔNG thấy nguồn ${rel(src)}`); return; }
  copyFileSync(src, dest);
  did.push(`${rel(dest)}${note ? " (TEMPLATE — cần chỉnh cho deploy thật)" : ""}`);
}

function ensureGitignore() {
  const gi = join(app, ".gitignore");
  const need = [".env", ".env.local", ".env.*.local", ".dev.vars", "**/.dev.vars", "node_modules/", "dist/", ".wrangler/", "coverage/"];
  if (!existsSync(gi)) {
    copyFileSync(join(templates, "gitignore.template"), gi);
    did.push(".gitignore (tạo từ template)");
    return;
  }
  const cur = readFileSync(gi, "utf8");
  const missing = need.filter((line) => !cur.split(/\r?\n/).some((l) => l.trim() === line));
  // secretMissing = trong các dòng SẼ THÊM có dòng chặn secret không. Dựa vào `missing` (đã so khớp
  // đúng dòng-rule qua l.trim()===line, KHÔNG dính comment) — tránh regex khớp nhầm ".env"/".dev.vars"
  // nằm trong 1 dòng comment mà báo sai trạng thái.
  const secretMissing = missing.some((l) => /^\.env/.test(l) || /\.dev\.vars$/.test(l));
  if (missing.length) {
    const block = `\n# --- appweb gates (activate-gates.mjs) ---\n${missing.join("\n")}\n`;
    writeFileSync(gi, cur.replace(/\s*$/, "") + "\n" + block);
    did.push(`.gitignore: thêm ${missing.length} dòng (${secretMissing ? "gồm chặn secret" : "không đụng secret sẵn có"})`);
  } else skip.push(".gitignore đã chặn đủ .env*/.dev.vars + build");
}

function rel(p) { return p.startsWith(app) ? p.slice(app.length + 1).replace(/\\/g, "/") : p; }
