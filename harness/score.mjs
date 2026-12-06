// npm run score: precision per rule from feedback.jsonl, the rules that fire wrongly most, and "missed" notes.
import { FEEDBACK, readJsonl, latestVerdicts, score, listRuns } from "./lib.mjs";

const verdicts = latestVerdicts(readJsonl(FEEDBACK));
if (!verdicts.length) {
  console.log(`No feedback yet. Run \`npm run review\` and mark some findings (runs: ${listRuns().length}).`);
  process.exit(0);
}
const s = score(verdicts);
const pct = (p) => (Number.isNaN(p) ? "-" : `${Math.round(p * 100)}%`);
const table = (head, rows) => [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");

console.log("## Precision per rule (wrong first)\n");
console.log(table(["rule", "correct", "wrong", "precision"], s.rules.map((r) => [r.key, r.correct, r.wrong, pct(r.precision)])));
const worst = s.rules.filter((r) => r.wrong > 0).slice(0, 5);
console.log(`\n## Fires wrongly most\n\n${worst.length ? worst.map((r) => `- ${r.key}: wrong ${r.wrong} of ${r.correct + r.wrong}`).join("\n") : "- none yet"}`);
const notes = verdicts.filter((v) => v.verdict === "wrong" && v.note);
if (notes.length) console.log(`\n## Why they were wrong\n\n${notes.map((v) => `- ${v.rule} (${v.run} ${v.id}): ${v.note}`).join("\n")}`);
console.log("\n## Precision per run\n");
console.log(table(["run", "correct", "wrong", "precision"], s.runs.map((r) => [r.key, r.correct, r.wrong, pct(r.precision)])));
console.log(`\n## Missed (findings the audit should have had)\n\n${s.missed.length ? s.missed.map((m) => `- ${m.run}${m.rule ? ` [${m.rule}]` : ""}: ${m.note}`).join("\n") : "- none yet"}`);
