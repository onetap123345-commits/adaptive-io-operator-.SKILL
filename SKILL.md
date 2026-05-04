---
name: adaptive-io-operator
description: Safely discover, learn, test, and create reusable adapters for unknown I/O devices, hardware interfaces, CLIs, APIs, file formats, sensors, actuators, UIs, and software tools. Use this skill whenever the user asks Codex to figure out how to use a new or poorly documented input/output surface, connected device, command-line tool, API, schema, protocol, sensor, hardware peripheral, file format, or external system; when Codex needs to infer behavior from docs or experiments; when safety risk must be classified before interacting; or when a working interaction should be converted into a reusable script, adapter, capability card, or procedural memory.
---

# Adaptive I/O Operator

Use this skill to turn unknown I/O surfaces into verified, bounded, reusable
adapters. The job is not free-form autonomy; it is safe discovery plus
evidence-based tool creation.

## Operating Loop

Follow this sequence:

1. Intake: identify the target, environment, available docs, allowed scope, and user constraints.
2. Classify risk: assign safety class `S0` through `S4` before interacting.
3. Discover passively: read docs, schemas, help text, descriptors, source, examples, and configs before probing.
4. Model the interface: list capabilities, inputs, outputs, state changes, errors, dependencies, safe probes, and unknowns.
5. Plan one experiment: choose the smallest reversible test and define expected output, timeout, rollback, and evidence fields.
6. Execute within scope: run only actions allowed by the safety class and user authorization.
7. Observe: capture exact commands, payloads, outputs, errors, timestamps, state changes, and side effects.
8. Reflect: classify the result as `success`, `partial`, `failure`, or `unsafe`; update the model.
9. Build adapter: convert verified behavior into a script, wrapper, command recipe, config, or skill note.
10. Verify and memorize: run a smoke test and a negative test, then write a capability card only for verified behavior.
11. Improve: compare new and old adapters before replacing working procedures.

## Safety Gates

Use the lowest applicable safety class:

- `S0` documentation only: read and summarize docs, schemas, manuals, examples, or source.
- `S1` sandboxed software read/probe: run read-only commands in a disposable or local-safe environment.
- `S2` local read-only device: inspect a local device only after identifying it and confirming the action is read-only.
- `S3` write-capable software or external service: require explicit user approval, auth review, rollback plan, and rate limits.
- `S4` physical actuation or safety-critical system: require explicit approval for each active action; stop if harm, damage, legal risk, medical risk, vehicle control, industrial control, or irreversible physical change is plausible.

Stop and ask the user before proceeding when target identity, authority, or risk
is unclear. Stop immediately if an action may write, actuate, delete, transmit,
purchase, unlock, move, heat, cool, dose, power-cycle, or affect production
without explicit authorization.

Read `references/safety-boundaries.md` before any `S2`, `S3`, or `S4` action.

## What To Produce

Produce the smallest useful artifact set for the request:

- Discovery report: target identity, available evidence, inferred interface model, safe probes, unknowns, and risk class.
- Evidence log: exact observations, preferably JSONL, preserving raw errors and outputs.
- Adapter: script, wrapper, prompt recipe, config, or command sequence with validation and bounded failure handling.
- Capability card: concise procedural memory for verified targets.
- Validation transcript: smoke test, negative test, prerequisites, and known failure cases.

Use `observed`, `inferred`, and `unknown` labels. Do not present guesses as facts.

## References

- Read `references/interface-taxonomy.md` when classifying an unfamiliar target.
- Read `references/discovery-playbooks.md` for CLI, API, file, serial, OS-device, sensor, actuator, or UI discovery patterns.
- Read `references/safety-boundaries.md` when any write, external service, device, credential, production, or physical side effect is possible.
- Read `references/adapter-contract.md` before creating or updating reusable adapters, evidence logs, capability cards, or validation transcripts.

## Helper Scripts

Use the bundled scripts when a persistent artifact is useful:

- `scripts/start_session.mjs`: create a session folder with evidence, discovery, capability, and validation files.
- `scripts/record_observation.mjs`: append one structured experiment observation to an evidence log.
- `scripts/render_capability_card.mjs`: create a capability card after verification.
- `scripts/compare_adapters.mjs`: compare a candidate adapter with an existing one before replacement.

These helpers require a `node` runtime.

Prefer scripts for repeatable bookkeeping, but do not run experiments just to
fill the scripts. The safety envelope comes first.

## Adapter Quality Bar

Accept a reusable adapter only when it:

- Identifies or fingerprints the target before acting.
- Validates required inputs, environment, credentials, and dependencies.
- Provides dry-run or read-only mode when possible.
- Uses timeouts, bounded retries, and clear error messages.
- Avoids hidden global state and undocumented side effects.
- Documents write actions, state changes, and rollback expectations.
- Has a smoke test and at least one negative test or replayable validation transcript.

When improving an existing adapter, keep the old method until the replacement is
verified to be safer, faster, more reliable, or simpler.
