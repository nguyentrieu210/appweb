#!/usr/bin/env node
// check-canon.mjs — gate chống mục nát cho bộ kinh sử C:\AppWeb (xem .claude/skills/CANON.md)
//
//   node scripts/check-canon.mjs          # kiểm — exit 1 nếu có FAIL
//   node scripts/check-canon.mjs --fix    # tự đồng bộ frontmatter con trỏ / tạo con trỏ thiếu
//
// Kiểm 5 nhóm:
//   1. Con trỏ user-level (~/.claude/skills/<skill>) tồn tại + frontmatter khớp 100% bản chuẩn
//   2. Mọi đường dẫn C:\AppWeb\... và references/*.md nhắc trong skill tồn tại thật
//   3. Không còn link file:/// trong skill (rot-prone)
//   4. Mọi thư mục app thực tế có mặt trong app-inventory.md
//   5. .gitignore còn chặn _BanGiao/ và secrets

import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url))); // C:\AppWeb
const SKILLS = join(ROOT, ".claude", "skills");
const USER_SKILLS = join(homedir(), ".claude", "skills");
const FIX = process.argv.includes("--fix");

let fails = 0, warns = 0, fixes = 0;
const ok = (m) => console.log(`  \x1b[32mOK\x1b[0m   ${m}`);
const fail = (m) => { fails++; console.log(`  \x1b[31mFAIL\x1b[0m ${m}`); };
const warn = (m) => { warns++; console.log(`  \x1b[33mWARN\x1b[0m ${m}`); };
const fixed = (m) => { fixes++; console.log(`  \x1b[36mFIX\x1b[0m  ${m}`); };

const read = (p) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");

// frontmatter thô: chuỗi giữa cặp --- đầu tiên
function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  return m ? m[1].trim() : null;
}

function skillDirs() {
  return readdirSync(SKILLS).filter((d) => {
    const p = join(SKILLS, d);
    return statSync(p).isDirectory() && existsSync(join(p, "SKILL.md"));
  });
}

// ---------- 1. Con trỏ user-level ----------
console.log("\n[1] Con trỏ user-level ↔ bản chuẩn");
for (const name of skillDirs()) {
  const canonical = read(join(SKILLS, name, "SKILL.md"));
  const fmCanon = frontmatter(canonical);
  if (!fmCanon) { fail(`${name}: bản chuẩn không có frontmatter`); continue; }

  const ptrPath = join(USER_SKILLS, name, "SKILL.md");
  if (!existsSync(ptrPath)) {
    if (FIX) {
      mkdirSync(dirname(ptrPath), { recursive: true });
      writeFileSync(ptrPath, pointerBody(name, fmCanon), "utf8");
      fixed(`${name}: tạo con trỏ mới ${ptrPath}`);
    } else fail(`${name}: THIẾU con trỏ ${ptrPath} (chạy --fix để tạo)`);
    continue;
  }
  const ptr = read(ptrPath);
  const fmPtr = frontmatter(ptr);
  if (fmPtr !== fmCanon) {
    if (FIX) {
      const body = ptr.replace(/^---\n[\s\S]*?\n---/, `---\n${fmCanon}\n---`);
      writeFileSync(ptrPath, body, "utf8");
      fixed(`${name}: đồng bộ lại frontmatter con trỏ`);
    } else fail(`${name}: frontmatter con trỏ LỆCH bản chuẩn (chạy --fix để đồng bộ)`);
  } else ok(`${name}: con trỏ khớp`);
}

function pointerBody(name, fm) {
  return `---
${fm}
---

# ${name} — con trỏ cấp user (→ bản chuẩn ở C:\\AppWeb\\)

Đây là bản **con trỏ** để skill nạp được ở **mọi phiên / mọi thư mục**. **Bản chuẩn (nguồn thẩm quyền)**:

**\`C:\\AppWeb\\.claude\\skills\\${name}\\SKILL.md\`**

## Làm ngay khi skill kích hoạt

1. ĐỌC nguyên văn bản chuẩn ở trên và làm đúng theo nó (kể cả các file references/ nó dẫn).
2. Không chép quy trình vào đây — nếu con trỏ này khác bản chuẩn, **tin bản chuẩn**.

> Đồng bộ: frontmatter file này phải GIỐNG HỆT bản chuẩn. Sửa description = sửa bản chuẩn trước,
> rồi chạy \`node C:\\AppWeb\\scripts\\check-canon.mjs --fix\`. Hiến chương: \`C:\\AppWeb\\.claude\\skills\\CANON.md\`.
`;
}

// ---------- 2 + 3. Đường dẫn trong skill ----------
console.log("\n[2] Đường dẫn C:\\AppWeb\\... và references/ trong skill tồn tại thật");
const mdFiles = [];
for (const name of skillDirs()) {
  const dir = join(SKILLS, name);
  for (const f of readdirSync(dir)) if (f.endsWith(".md")) mdFiles.push(join(dir, f));
  const refDir = join(dir, "references");
  if (existsSync(refDir)) for (const f of readdirSync(refDir)) if (f.endsWith(".md")) mdFiles.push(join(refDir, f));
}
mdFiles.push(join(SKILLS, "CANON.md"));

let pathChecked = 0, pathBad = 0, fileLinks = 0;
for (const file of mdFiles) {
  const text = read(file);
  const rel = file.slice(ROOT.length + 1);

  // 3. link file:/// bị cấm (CANON.md được miễn — điều luật nhắc chính chuỗi này)
  if (!file.endsWith("CANON.md") && /file:\/\/\//.test(text)) { fail(`${rel}: còn link file:/// (bị cấm — mục 3.6 CANON)`); fileLinks++; }

  // 2. đường dẫn tuyệt đối C:\AppWeb\...
  const absRe = /C:\\AppWeb\\[^\s`"'()|>*,;{}[\]]+/g;
  const seen = new Set();
  for (const raw of text.match(absRe) ?? []) {
    let p = raw.replace(/[\\.…:]+$/, "");
    if (/[<>…*]|YYYY|<App>|<TenApp>|<slug|<app>|<skill>/.test(p)) continue; // placeholder
    if (/\\_BanGiao(\\|$)/.test(p)) continue; // sổ bàn giao: tạo-khi-cần theo thiết kế, ngoài repo
    if (seen.has(p)) continue;
    seen.add(p);
    pathChecked++;
    if (!existsSync(p)) { fail(`${rel}: đường dẫn chết \`${p}\``); pathBad++; }
  }

  // 2b. references/xxx.md tương đối (so với thư mục skill chứa file)
  const relRe = /`references\/([\w.-]+\.md)`/g;
  let m;
  while ((m = relRe.exec(text)) !== null) {
    pathChecked++;
    // thử theo thư mục của chính file, rồi theo skill app-factory (nơi chứa contracts dùng chung)
    const cands = [join(dirname(file), "references", m[1]), join(SKILLS, "app-factory", "references", m[1]), join(SKILLS, "appweb-ecosystem", "references", m[1])];
    if (!cands.some((c) => existsSync(c))) { fail(`${rel}: references chết \`references/${m[1]}\``); pathBad++; }
  }
}
if (pathBad === 0) ok(`${pathChecked} đường dẫn đều sống${fileLinks === 0 ? ", không còn file:///" : ""}`);

// ---------- 4. Kiểm kê app ----------
console.log("\n[3] Mọi thư mục app có mặt trong app-inventory.md");
const inventory = read(join(SKILLS, "appweb-ecosystem", "references", "app-inventory.md"));
const NOT_APPS = new Set(["docs", "templates", "scripts", "file", "_BanGiao", "node_modules"]);
const appDirs = readdirSync(ROOT).filter((d) => {
  if (d.startsWith(".") || NOT_APPS.has(d)) return false;
  try { return statSync(join(ROOT, d)).isDirectory(); } catch { return false; }
});
let missing = 0;
for (const app of appDirs) {
  if (!inventory.includes(`**${app}**`)) { fail(`app-inventory.md THIẾU app \`${app}\` — bổ sung dòng kiểm kê`); missing++; }
}
if (missing === 0) ok(`${appDirs.length} thư mục app đều đã kiểm kê`);

// ---------- 5. .gitignore an toàn ----------
console.log("\n[4] .gitignore còn chặn sổ bàn giao + secrets");
const gi = read(join(ROOT, ".gitignore"));
for (const must of ["_BanGiao/", ".dev.vars", "node_modules/"]) {
  if (gi.includes(must)) ok(`chặn ${must}`);
  else fail(`.gitignore MẤT dòng chặn \`${must}\``);
}

// ---------- Tổng kết ----------
console.log(`\n===> ${fails === 0 ? "\x1b[32mCANON XANH\x1b[0m" : `\x1b[31m${fails} FAIL\x1b[0m`}${warns ? ` · ${warns} WARN` : ""}${fixes ? ` · ${fixes} đã fix` : ""}`);
process.exit(fails === 0 ? 0 : 1);
