#!/usr/bin/env node
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";

const choices = new Set(["S0", "S1", "S2", "S3", "S4"]);

function usage(message) {
  if (message) console.error(`Error: ${message}`);
  console.error("Usage: node scripts/start_session.mjs --target-id <id> --safety-class S0|S1|S2|S3|S4 [--output-dir <dir>] [--session-id <id>]");
  process.exit(message ? 1 : 0);
}

function utcNow() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
}

function timestamp() {
  return new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function slug(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "unknown-target";
}

const { values } = parseArgs({
  options: {
    "target-id": { type: "string" },
    "safety-class": { type: "string" },
    "output-dir": { type: "string", default: "." },
    "session-id": { type: "string" },
    help: { type: "boolean", short: "h" }
  }
});

if (values.help) usage();
if (!values["target-id"]) usage("Missing --target-id.");
if (!values["safety-class"] || !choices.has(values["safety-class"])) usage("Invalid --safety-class.");

const sessionId = values["session-id"] || `${timestamp()}-${slug(values["target-id"])}`;
const sessionDir = join(values["output-dir"], sessionId);

if (existsSync(sessionDir)) usage(`Session directory already exists: ${sessionDir}`);
mkdirSync(sessionDir, { recursive: true });

const metadata = {
  target_id: values["target-id"],
  session_id: sessionId,
  safety_class: values["safety-class"],
  created_at: utcNow()
};

writeFileSync(join(sessionDir, "session.json"), `${JSON.stringify(metadata, null, 2)}\n`, "utf8");
writeFileSync(join(sessionDir, "evidence.jsonl"), "", "utf8");
writeFileSync(
  join(sessionDir, "discovery_report.md"),
  `# Discovery Report: ${values["target-id"]}\n\n` +
    "## Summary\n\n" +
    "## Safety Class\n\n" +
    `${values["safety-class"]}\n\n` +
    "## Target Fingerprint\n\n" +
    "## Observed Evidence\n\n" +
    "## Inferred Interface Model\n\n" +
    "## Safe Read Actions\n\n" +
    "## Write or Actuation Actions\n\n" +
    "## Unknowns and Risks\n\n" +
    "## Recommended Next Experiment\n",
  "utf8"
);
writeFileSync(
  join(sessionDir, "validation_transcript.md"),
  `# Validation Transcript: ${values["target-id"]}\n\n` +
    "## Preconditions\n\n" +
    "## Smoke Test\n\n" +
    "## Negative Test\n\n" +
    "## Raw Evidence\n\n" +
    "## Result\n\n" +
    "## Known Limits\n",
  "utf8"
);
writeFileSync(
  join(sessionDir, "capability_card.yaml"),
  `target_id: ${JSON.stringify(values["target-id"])}\n` +
    'interface_type: ""\n' +
    `safety_class: ${JSON.stringify(values["safety-class"])}\n` +
    'connection_method: ""\n' +
    "prerequisites: []\n" +
    'authentication: ""\n' +
    "safe_read_actions: []\n" +
    "write_or_actuation_actions: []\n" +
    'adapter_path: ""\n' +
    'known_good_example: ""\n' +
    "validation_status: unverified\n" +
    "known_failures: []\n" +
    "do_not_use_when: []\n" +
    'last_verified: ""\n',
  "utf8"
);

console.log(sessionDir);
