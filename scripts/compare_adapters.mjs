#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { parseArgs } from "node:util";

const lowerIsBetter = new Set(["latency_ms", "error_rate", "steps", "risk_score", "maintenance_cost"]);
const higherIsBetter = new Set(["success_rate", "test_pass_rate", "coverage_score", "simplicity_score", "safety_score"]);

function usage(message) {
  if (message) console.error(`Error: ${message}`);
  console.error("Usage: node scripts/compare_adapters.mjs --old old_metrics.json --new new_metrics.json --output comparison.md");
  process.exit(message ? 1 : 0);
}

function loadJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new Error(`Unable to read JSON file ${path}: ${error.message}`);
  }
}

function compareMetric(name, oldValue, newValue) {
  if (typeof oldValue !== "number" || typeof newValue !== "number") {
    const status = JSON.stringify(oldValue) === JSON.stringify(newValue) ? "same" : "changed";
    return `- ${name}: ${status} (old=${JSON.stringify(oldValue)}, new=${JSON.stringify(newValue)})`;
  }
  const delta = newValue - oldValue;
  let verdict = delta === 0 ? "same" : "changed";
  if (lowerIsBetter.has(name)) verdict = delta < 0 ? "better" : delta > 0 ? "worse" : "same";
  if (higherIsBetter.has(name)) verdict = delta > 0 ? "better" : delta < 0 ? "worse" : "same";
  const sign = delta > 0 ? "+" : "";
  return `- ${name}: ${verdict} (old=${oldValue}, new=${newValue}, delta=${sign}${delta})`;
}

const { values } = parseArgs({
  options: {
    old: { type: "string" },
    new: { type: "string" },
    output: { type: "string" },
    help: { type: "boolean", short: "h" }
  }
});

if (values.help) usage();
for (const key of ["old", "new", "output"]) {
  if (!values[key]) usage(`Missing --${key}.`);
}

try {
  const oldMetrics = loadJson(values.old);
  const newMetrics = loadJson(values.new);
  const keys = [...new Set([...Object.keys(oldMetrics), ...Object.keys(newMetrics)])].sort();

  let recommendation = "manual review required";
  if (newMetrics.validation_status !== "verified") {
    recommendation = "keep old adapter; candidate is not verified";
  } else if (oldMetrics.validation_status !== "verified") {
    recommendation = "candidate can replace old adapter if safety class is acceptable";
  } else {
    recommendation = "candidate can replace old adapter only if metric tradeoffs are acceptable";
  }

  const content = [
    "# Adapter Comparison",
    "",
    "Do not replace the old adapter unless the candidate is verified and improves safety, reliability, speed, or simplicity.",
    "",
    "## Metrics",
    "",
    ...keys.map((key) => compareMetric(key, oldMetrics[key], newMetrics[key])),
    "",
    "## Recommendation",
    "",
    recommendation,
    ""
  ].join("\n");

  mkdirSync(dirname(values.output), { recursive: true });
  writeFileSync(values.output, content, "utf8");
  console.log(values.output);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
