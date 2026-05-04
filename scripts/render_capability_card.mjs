#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { parseArgs } from "node:util";

const safetyClasses = new Set(["S0", "S1", "S2", "S3", "S4"]);
const statuses = new Set(["unverified", "verified", "deprecated"]);

function usage(message) {
  if (message) console.error(`Error: ${message}`);
  console.error("Usage: node scripts/render_capability_card.mjs --output capability_card.yaml --target-id <id> --interface-type <type> --safety-class S0|S1|S2|S3|S4 [--safe-read-action <text> ...]");
  process.exit(message ? 1 : 0);
}

function list(values) {
  const items = Array.isArray(values) ? values : values ? [values] : [];
  if (items.length === 0) return "[]";
  return `\n${items.map((item) => `  - ${JSON.stringify(item)}`).join("\n")}`;
}

function yamlListField(name, values) {
  const rendered = list(values);
  return rendered === "[]" ? `${name}: []` : `${name}:${rendered}`;
}

const { values } = parseArgs({
  options: {
    output: { type: "string" },
    "target-id": { type: "string" },
    "interface-type": { type: "string" },
    "safety-class": { type: "string" },
    "connection-method": { type: "string", default: "" },
    authentication: { type: "string", default: "" },
    "adapter-path": { type: "string", default: "" },
    "known-good-example": { type: "string", default: "" },
    "validation-status": { type: "string", default: "verified" },
    prerequisite: { type: "string", multiple: true, default: [] },
    "safe-read-action": { type: "string", multiple: true, default: [] },
    "write-or-actuation-action": { type: "string", multiple: true, default: [] },
    "known-failure": { type: "string", multiple: true, default: [] },
    "do-not-use-when": { type: "string", multiple: true, default: [] },
    help: { type: "boolean", short: "h" }
  }
});

if (values.help) usage();
for (const key of ["output", "target-id", "interface-type", "safety-class"]) {
  if (!values[key]) usage(`Missing --${key}.`);
}
if (!safetyClasses.has(values["safety-class"])) usage("Invalid --safety-class.");
if (!statuses.has(values["validation-status"])) usage("Invalid --validation-status.");

const lastVerified = values["validation-status"] === "verified" ? new Date().toISOString().slice(0, 10) : "";
const content = [
  `target_id: ${JSON.stringify(values["target-id"])}`,
  `interface_type: ${JSON.stringify(values["interface-type"])}`,
  `safety_class: ${JSON.stringify(values["safety-class"])}`,
  `connection_method: ${JSON.stringify(values["connection-method"])}`,
  yamlListField("prerequisites", values.prerequisite),
  `authentication: ${JSON.stringify(values.authentication)}`,
  yamlListField("safe_read_actions", values["safe-read-action"]),
  yamlListField("write_or_actuation_actions", values["write-or-actuation-action"]),
  `adapter_path: ${JSON.stringify(values["adapter-path"])}`,
  `known_good_example: ${JSON.stringify(values["known-good-example"])}`,
  `validation_status: ${values["validation-status"]}`,
  yamlListField("known_failures", values["known-failure"]),
  yamlListField("do_not_use_when", values["do-not-use-when"]),
  `last_verified: ${JSON.stringify(lastVerified)}`,
  ""
].join("\n");

mkdirSync(dirname(values.output), { recursive: true });
writeFileSync(values.output, content, "utf8");
console.log(values.output);
