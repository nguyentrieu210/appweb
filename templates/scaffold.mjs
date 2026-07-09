#!/usr/bin/env node
/**
 * scaffold.mjs — sinh KHUNG app MỚI theo chuẩn AppWeb (single-package, 2-DB single-tenant).
 * Sinh cấu trúc + config + cổng chặn + docs stub + worker tối thiểu (có /api/health thật).
 * KHÔNG cài deps, KHÔNG dựng UI thật — đó là PHA 5 build theo BRD. Đây là bộ khung deterministic.
 *
 * Chạy TRONG thư mục app mới (rỗng):
 *     mkdir MyApp && cd MyApp
 *     node ../templates/scaffold.mjs my-app "Tên App"
 *     node ../templates/scaffold.mjs my-app "Tên App" --force   # ghi đè
 *
 * Sau đó: npm install → npx shadcn init → điền database_id (wrangler d1 create) → build theo BRD.
 */
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { existsSync, mkdirSync, writeFileSync, copyFileSync, readdirSync } from "node:fs";

const args = process.argv.slice(2).filter((a) => a !== "--force");
const FORCE = process.argv.includes("--force");
const slug = (args[0] || "").trim();
const displayName = (args[1] || slug || "App").trim();
if (!/^[a-z][a-z0-9-]*$/.test(slug)) {
  console.error('Cú pháp: node ../templates/scaffold.mjs <app-slug-kebab> "Tên App" [--force]');
  process.exit(1);
}
const templates = dirname(fileURLToPath(import.meta.url));
const app = process.cwd();
const C = { g: "\x1b[32m", y: "\x1b[33m", b: "\x1b[1m", dim: "\x1b[2m", x: "\x1b[0m" };

if (existsSync(join(app, "package.json")) && !FORCE) {
  console.error(`${C.y}Thư mục đã có package.json — chạy trong thư mục RỖNG, hoặc --force.${C.x}`);
  process.exit(1);
}

const dirs = ["src/frontend", "src/worker", "migrations/platform", "migrations/customer", "docs", "scripts", ".github/workflows", "public/icons"];
dirs.forEach((d) => mkdirSync(join(app, d), { recursive: true }));

const files = {
  "package.json": JSON.stringify({
    name: slug, private: true, type: "module", version: "0.1.0",
    scripts: {
      dev: "concurrently -k -n worker,web \"npm:dev:worker\" \"npm:dev:web\"",
      "dev:web": "vite --host 127.0.0.1 --port 5173",
      "dev:worker": "wrangler dev --port 8792",
      build: "vite build",
      preview: "vite preview --host 127.0.0.1",
      check: "tsc --noEmit -p tsconfig.app.json && tsc --noEmit -p tsconfig.worker.json",
      verify: "node scripts/verify.mjs",
      "deploy:staging": "vite build && wrangler deploy -c wrangler.staging.toml",
      "deploy:production": "vite build && wrangler deploy -c wrangler.toml",
      "db:platform:migrate": `wrangler d1 execute ${slug}-platform --local --file=./migrations/platform/0001_init.sql`,
      "db:customer:migrate": `wrangler d1 execute ${slug}-customer --local --file=./migrations/customer/0001_init.sql`,
      "db:migrate": "npm run db:platform:migrate && npm run db:customer:migrate",
      "db:migrate:remote": `wrangler d1 execute ${slug}-platform --remote --file=./migrations/platform/0001_init.sql && wrangler d1 execute ${slug}-customer --remote --file=./migrations/customer/0001_init.sql`,
      "db:backup:remote": `wrangler d1 export ${slug}-customer --remote --output backup-customer.sql`,
    },
  }, null, 2) + "\n",

  "wrangler.toml": `name = "${slug}-prod"
main = "src/worker/index.ts"
compatibility_date = "2026-01-01"
compatibility_flags = ["nodejs_compat"]

[assets]
directory = "./dist/frontend"
binding = "ASSETS"
not_found_handling = "single-page-application"

[[d1_databases]]
binding = "PLATFORM_DB"
database_name = "${slug}-platform"
database_id = "REPLACE_ME_wrangler_d1_create"

[[d1_databases]]
binding = "CUSTOMER_DB"
database_name = "${slug}-customer"
database_id = "REPLACE_ME_wrangler_d1_create"

[[r2_buckets]]
binding = "FILES"
bucket_name = "${slug}-files"

[vars]
APP_VERSION = "0.1.0"
`,
  "wrangler.staging.toml": `# Bản staging — Worker + database_id RIÊNG. Đổi database_id sang bản staging thật.
name = "${slug}-staging"
main = "src/worker/index.ts"
compatibility_date = "2026-01-01"
compatibility_flags = ["nodejs_compat"]
[assets]
directory = "./dist/frontend"
binding = "ASSETS"
not_found_handling = "single-page-application"
[[d1_databases]]
binding = "PLATFORM_DB"
database_name = "${slug}-platform-staging"
database_id = "REPLACE_ME"
[[d1_databases]]
binding = "CUSTOMER_DB"
database_name = "${slug}-customer-staging"
database_id = "REPLACE_ME"
[[r2_buckets]]
binding = "FILES"
bucket_name = "${slug}-files-staging"
`,

  "tsconfig.json": JSON.stringify({ files: [], references: [{ path: "./tsconfig.app.json" }, { path: "./tsconfig.worker.json" }] }, null, 2) + "\n",
  "tsconfig.app.json": JSON.stringify({ compilerOptions: { target: "ES2022", lib: ["ES2022", "DOM", "DOM.Iterable"], module: "ESNext", moduleResolution: "bundler", jsx: "react-jsx", strict: true, noEmit: true, skipLibCheck: true, baseUrl: ".", paths: { "@/*": ["./src/frontend/*"] } }, include: ["src/frontend"] }, null, 2) + "\n",
  "tsconfig.worker.json": JSON.stringify({ compilerOptions: { target: "ES2022", lib: ["ES2022"], module: "ESNext", moduleResolution: "bundler", types: ["@cloudflare/workers-types"], strict: true, noEmit: true, skipLibCheck: true }, include: ["src/worker"] }, null, 2) + "\n",

  "vite.config.ts": `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

// KHÔNG selfDestroying cho app sẽ deploy (xem RULES.md — bug PWA install prompt).
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src/frontend", import.meta.url)) } },
  build: { outDir: "dist/frontend" },
});
`,

  "src/worker/index.ts": `import { Hono } from "hono";

type Env = { PLATFORM_DB: D1Database; CUSTOMER_DB: D1Database; FILES: R2Bucket; APP_VERSION?: string };
const app = new Hono<{ Bindings: Env }>();

// Health THẬT: SELECT 1 trên cả 2 DB + R2 head (smoke test mới có ý nghĩa — RULES.md).
app.get("/api/health", async (c) => {
  const out: Record<string, string> = { version: c.env.APP_VERSION ?? "0.1.0" };
  try { await c.env.PLATFORM_DB.prepare("SELECT 1").first(); out.platform_db = "ok"; } catch { out.platform_db = "fail"; }
  try { await c.env.CUSTOMER_DB.prepare("SELECT 1").first(); out.customer_db = "ok"; } catch { out.customer_db = "fail"; }
  try { await c.env.FILES.head("__health__"); out.r2 = "ok"; } catch { out.r2 = "fail"; /* head key thiếu = null (không throw); throw = R2 lỗi thật */ }
  const ok = out.platform_db === "ok" && out.customer_db === "ok";
  return c.json({ ok, data: out }, ok ? 200 : 503);
});

// TODO (PHA 5): auth, permission server-side, crudFactory, license check, /api/platform/* (HMAC).
app.get("/api/*", (c) => c.json({ ok: false, error: { code: "NOT_FOUND", message: "Chưa cài route" } }, 404));

export default app;
`,

  "src/frontend/main.tsx": `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
`,
  "src/frontend/App.tsx": `export default function App() {
  // TODO (PHA 5): AppShell + BottomNav + DataView + FormDrawer + Login/Dashboard/Settings theo RULES.md.
  return <div style={{ padding: 24, fontFamily: "system-ui" }}>${displayName} — khung scaffold. Build tiếp theo BRD.</div>;
}
`,
  "index.html": `<!doctype html>
<html lang="vi"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>${displayName}</title></head>
<body><div id="root"></div><script type="module" src="/src/frontend/main.tsx"></script></body></html>
`,

  "migrations/platform/0001_init.sql": "-- Platform DB (license/control-plane). Thêm bảng theo SAAS_PLATFORM_OPERATIONS.md nếu là control plane.\n-- Tối thiểu app thường: users, roles, role_permissions, sessions, audit_logs.\n",
  "migrations/customer/0001_init.sql": "-- Customer DB (dữ liệu nghiệp vụ). Thêm bảng entity theo BRD.\n",

  "docs/BRD.md": `# BRD — ${displayName}\n\n> PHA 2. Điền: mục tiêu · actor/vai trò · entity+field · luồng nghiệp vụ · **permission matrix** · màn hình · ngoài phạm vi MVP · câu hỏi mở. Xem QuanLyNhaTro/docs/BRD.md làm mẫu.\n`,
  "docs/AI_PROJECT_CONTEXT.md": `# AI PROJECT CONTEXT — ${displayName}\n\n## Tổng quan\n(app này là gì, cho ai, giải quyết gì)\n\n## Kiến trúc\nReact + shadcn/ui + Cloudflare Worker (Hono) + D1 (PLATFORM_DB + CUSTOMER_DB) + R2. Single-tenant.\n\n## Trạng thái\n- Mới scaffold. Chưa build UI/route.\n\n## Việc tiếp\n1. npm install + npx shadcn init\n2. wrangler d1 create ${slug}-platform / ${slug}-customer → điền database_id\n3. Build theo BRD (PHA 5).\n`,
  "docs/PROJECT_STRUCTURE.md": `# PROJECT STRUCTURE — ${displayName}\n\n\`src/frontend/\` React SPA · \`src/worker/\` Hono API · \`migrations/{platform,customer}/\` · \`docs/\` · gate: \`scripts/verify.mjs\` + \`.github/workflows/\`.\n`,
  "README.md": `# ${displayName}\n\nApp AppWeb (React + shadcn/ui + Cloudflare Worker/D1/R2). Đọc \`C:\\\\AppWeb\\\\AGENTS.md\` + \`docs/AI_PROJECT_CONTEXT.md\` trước.\n\n\`\`\`bash\nnpm install\nnpm run dev\nnpm run verify\n\`\`\`\n`,
  "changelog.md": `# Changelog — ${displayName}\n\n## 0.1.0 — (scaffold)\n- Khởi tạo khung theo chuẩn AppWeb.\n`,
};

let n = 0;
for (const [rel, content] of Object.entries(files)) {
  const dest = join(app, rel);
  if (existsSync(dest) && !FORCE) continue;
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, content);
  n++;
}
// Cổng chặn từ templates
[["verify.mjs", "scripts/verify.mjs"], ["ci.yml", ".github/workflows/ci.yml"], ["deploy.yml", ".github/workflows/deploy.yml"], ["gitignore.template", ".gitignore"]]
  .forEach(([s, d]) => { const dest = join(app, d); if (!existsSync(dest) || FORCE) { copyFileSync(join(templates, s), dest); n++; } });

console.log(`\n${C.g}${C.b}✓ Scaffold ${slug} — ghi ${n} file.${C.x}`);
console.log(`${C.b}Bước tiếp:${C.x}`);
console.log(`  1) npm install  (react, react-dom, hono, vite, @vitejs/plugin-react, @cloudflare/workers-types, typescript, concurrently...)`);
console.log(`  2) npx shadcn init  → cài component CẦN DÙNG NGAY.`);
console.log(`  3) wrangler d1 create ${slug}-platform && wrangler d1 create ${slug}-customer → điền database_id vào wrangler.toml.`);
console.log(`  4) npm run verify  (typecheck/build sẽ đỏ tới khi cài deps + build UI — đó là PHA 5).`);
console.log(`  5) Build theo docs/BRD.md, mỗi màn hình 1 nhánh/commit. Xem AGENTS.md + skill app-factory.\n`);
