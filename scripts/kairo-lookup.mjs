#!/usr/bin/env node
// kairo-lookup.mjs — Tra kho tri thức nghiệp vụ (Kairo encyclopedia) làm TÀI LIỆU THAM KHẢO cho PHA 1 research.
//
//   node scripts/kairo-lookup.mjs "<mô tả ngành/yêu cầu khách>"   # tra tự do — LIỆT KÊ mọi candidate
//   node scripts/kairo-lookup.mjs --scenario general_retail_pos   # tra thẳng 1 scenario
//   node scripts/kairo-lookup.mjs --family retail_and_distribution
//   node scripts/kairo-lookup.mjs "<...>" --json                  # xuất JSON cho agent
//
// NGUYÊN TẮC (rút từ bug "bếp từ"): công cụ này KHÔNG phân loại, KHÔNG chọn 1 đáp án. Nó SURFACE mọi
// khả năng + khung operating-model chuẩn ngành + câu hỏi mở, để agent research / người QUYẾT. Không có
// fuzzy token-overlap (thứ gây phân loại sai) — chỉ khớp cụm từ nguyên vẹn, và luôn trả về nhiều candidate.

import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const DATA = join(dirname(dirname(fileURLToPath(import.meta.url))), ".claude", "skills", "app-factory", "references", "kairo-encyclopedia");
const load = (f) => JSON.parse(readFileSync(join(DATA, f), "utf8"));

const scenarios = load("scenario-catalog.json").scenarios;
const models = load("operating-model-catalog.json").models;
const templates = load("family-templates.json").templates;
const decisions = new Map(load("decision-registry.json").decisions.map((d) => [d.id, d]));
const viHints = load("vi-family-hints.json").hints;

const norm = (s = "") => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/\s+/g, " ");
const modelBy = new Map(models.map((m) => [m.source_scenario_id, m]));

function familyOf(scenarioId) {
  const m = modelBy.get(scenarioId);
  return m?.family_template ?? m?.industry?.family ?? scenarios.find((s) => s.id === scenarioId)?.industry?.family ?? "unknown";
}

// Khớp THẬT: đếm số match_term (cụm nguyên vẹn) xuất hiện trong query. KHÔNG fuzzy.
function candidatesFor(query) {
  const q = ` ${norm(query)} `;
  const out = [];
  for (const s of scenarios) {
    const hits = (s.match_terms ?? []).filter((t) => q.includes(` ${norm(t)} `));
    const anti = (s.anti_terms ?? []).filter((t) => q.includes(` ${norm(t)} `));
    if (hits.length && !anti.length) out.push({ id: s.id, hits, family: familyOf(s.id) });
  }
  return out.sort((a, b) => b.hits.length - a.hits.length);
}

function familyBrief(family) {
  const t = templates[family];
  if (!t) return null;
  return { family, ...t };
}

// Fallback khi free-text KHÔNG khớp scenario nào: gợi ý YẾU họ ngành theo chỉ mục tiếng Việt.
function familyHintsFor(query) {
  const q = ` ${norm(query)} `;
  const out = [];
  for (const h of viHints) {
    const kw = (h.keywords ?? []).filter((k) => q.includes(` ${norm(k)} `));
    if (kw.length) out.push({ family: h.family, closest_domain: h.closest_domain, coverage_note: h.coverage_note, matched: kw });
  }
  // gộp theo family, giữ note đầu tiên
  const seen = new Map();
  for (const o of out) if (!seen.has(o.family)) seen.set(o.family, o);
  return [...seen.values()];
}

function questionsFor(scenarioIds) {
  const ids = new Set();
  for (const sid of scenarioIds) for (const q of scenarios.find((s) => s.id === sid)?.critical_questions ?? []) ids.add(q);
  return [...ids].map((id) => decisions.get(id)).filter(Boolean);
}

// ---- CLI ----
const args = process.argv.slice(2);
const flag = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : null; };
const asJson = args.includes("--json");
const scenarioArg = flag("--scenario");
const familyArg = flag("--family");
const freeText = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--scenario" && args[i - 1] !== "--family").join(" ").trim();

let result;
if (scenarioArg) {
  const s = scenarios.find((x) => x.id === scenarioArg);
  if (!s) { console.error(`Không có scenario \`${scenarioArg}\``); process.exit(1); }
  result = { mode: "scenario", query: scenarioArg, candidates: [{ id: s.id, hits: s.match_terms ?? [], family: familyOf(s.id) }] };
} else if (familyArg) {
  result = { mode: "family", query: familyArg, candidates: [] };
} else if (freeText) {
  result = { mode: "free-text", query: freeText, candidates: candidatesFor(freeText) };
} else {
  console.error("Dùng: node scripts/kairo-lookup.mjs \"<mô tả ngành>\" | --scenario <id> | --family <name>");
  process.exit(2);
}

// Nếu free-text không ra candidate → gợi ý họ ngành theo chỉ mục VN (surface, không quyết).
const hints = result.mode === "free-text" && !result.candidates.length ? familyHintsFor(result.query) : [];
const fams = familyArg
  ? [familyArg]
  : [...new Set([...result.candidates.map((c) => c.family), ...hints.map((h) => h.family)])];
const briefs = fams.map(familyBrief).filter(Boolean);
const questions = questionsFor(result.candidates.map((c) => c.id));

if (asJson) {
  console.log(JSON.stringify({ ...result, family_hints: hints, family_operating_models: briefs, open_questions: questions }, null, 2));
  process.exit(0);
}

// ---- Bản in cho người/agent đọc ----
const L = [];
L.push(`# Kairo reference brief — ${result.mode}: "${result.query}"`);
L.push("");
L.push("> TÀI LIỆU THAM KHẢO cho PHA 1 research — KHÔNG phải phân loại tự động. Liệt kê MỌI ngành khả dĩ +");
L.push("> khung nghiệp vụ chuẩn + câu hỏi mở. Agent research/người ĐỌC và QUYẾT; công cụ này không chọn thay.");
L.push("");
if (result.mode !== "family") {
  if (!result.candidates.length) {
    L.push("## Candidate scenario: KHÔNG khớp cụm từ nào trong 95 scenario (OUT_OF_CATALOG)");
    L.push("→ Ngành này chưa có scenario riêng — KHÔNG bịa. Dưới đây là gợi ý YẾU họ ngành gần nhất theo từ khóa (xác minh ở Cổng 1).");
    if (hints.length) {
      L.push("");
      L.push(`## Gợi ý họ ngành gần nhất (${hints.length} — từ chỉ mục VN, GỢI Ý yếu, không phải phân loại):`);
      for (const h of hints) L.push(`- họ **${h.family}**${h.closest_domain ? ` (gần nhất: ${h.closest_domain})` : ""} — khớp từ khóa: ${h.matched.map((m) => `"${m}"`).join(", ")}${h.coverage_note ? `\n  · Lưu ý phủ: ${h.coverage_note}` : ""}`);
    }
  } else {
    L.push(`## Candidate scenario (${result.candidates.length} — KHÔNG chọn 1, cân nhắc cả danh sách):`);
    for (const c of result.candidates) L.push(`- \`${c.id}\` — họ **${c.family}** — khớp: ${c.hits.map((h) => `"${h}"`).join(", ")}`);
    if (result.candidates.length > 1) L.push(`\n⚠️ Nhiều candidate khác họ → mơ hồ ngành. ĐẨY câu hỏi phân định lên Cổng 1 (người) trước khi chốt, đừng để công cụ tự quyết.`);
  }
  L.push("");
}
L.push(`## Khung operating-model chuẩn theo họ ngành (${briefs.length}) — checklist chống-bỏ-sót khi research:`);
for (const b of briefs) {
  L.push(`\n### Họ: ${b.family}`);
  for (const k of ["actors", "value_chain", "processes", "rules", "kpis", "controls", "exceptions", "scope_out"]) {
    if (b[k]?.length) L.push(`- **${k}**: ${b[k].join(" · ")}`);
  }
}
if (questions.length) {
  L.push(`\n## Câu hỏi mở PHẢI hỏi ở Cổng 1 (${questions.length}):`);
  for (const q of questions) L.push(`- (${q.impact}) ${q.question_vi}  _[${q.id}]_`);
}
console.log(L.join("\n"));
