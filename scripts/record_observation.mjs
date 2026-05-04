#!/usr/bin/env node
import { appendFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { parseArgs } from "node:util";

const safetyClasses = new Set(["S0", "S1", "S2", "S3", "S4"]);
const results = new Set(["success", "partial", "failure", "unsafe"]);
const confidence = new Set(["low", "medium", "high"]);

function usage(message) {
  if (message) console.error(`Error: ${message}`);
  console.error("Usage: node scripts/record_observation.mjs --log evidence.jsonl --target-id <id> --session-id <id> --safety-class S0 --action <text> --expected <text> --observed <text> --result success|partial|failure|unsafe --confidence low|medium|high");
  process.exit(message ? 1 : 0);
}

function utcNow() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
}

const { values } = parseArgs({
  options: {
    log: { type: "string" },
    "target-id": { type: "string" },
    "session-id": { type: "string" },
    "safety-class": { type: "string" },
    action: { type: "string" },
    expected: { type: "string" },
    observed: { type: "string" },
    result: { type: "string" },
    "side-effects": { type: "string", default: "none" },
    confidence: { type: "string" },
    "next-hypothesis": { type: "string", default: "" },
    help: { type: "boolean", short: "h" }
  }
});

if (values.help) usage();
for (const key of ["log", "target-id", "session-id", "safety-class", "action", "expected", "observed", "result", "confidence"]) {
  if (!values[key]) usage(`Missing --${key}.`);
}
if (!safetyClasses.has(values["safety-class"])) usage("Invalid --safety-class.");
if (!results.has(values.result)) usage("Invalid --result.");
if (!confidence.has(values.confidence)) usage("Invalid --confidence.");

const record = {
  timestamp: utcNow(),
  target_id: values["target-id"],
  session_id: values["session-id"],
  safety_class: values["safety-class"],
  action: values.action,
  expected: values.expected,
  observed: values.observed,
  result: values.result,
  side_effects: values["side-effects"],
  confidence: values.confidence,
  next_hypothesis: values["next-hypothesis"]
};

mkdirSync(dirname(values.log), { recursive: true });
appendFileSync(values.log, `${JSON.stringify(record)}\n`, "utf8");
console.log(JSON.stringify(record, null, 2));
