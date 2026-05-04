# Discovery Playbooks

Use the relevant playbook after classifying the target and safety class.

## Documentation and Schema

1. Identify version, scope, warnings, auth, rate limits, and examples.
2. Extract nouns: resources, commands, payload fields, files, states, events.
3. Extract verbs: read, list, validate, create, update, delete, actuate.
4. Separate safe read actions from write or actuation actions.
5. Build a minimal interface map with evidence labels.

## CLI or Local Tool

Start with passive or read-only commands:

- Locate binary and version.
- Read `--help`, `help`, man page, docs, examples, and config references.
- Inspect exit codes and output formats.
- Prefer commands that list, show, validate, dry-run, or print config.

Avoid commands that install, remove, format, flash, reset, start services, change
permissions, write config, delete data, or contact external services unless the
user approved the action.

## Network API

1. Read OpenAPI, GraphQL schema, SDK docs, or examples.
2. Identify auth method, base URL, environment, rate limits, and idempotency.
3. Prefer `GET`, introspection, schema validation, or sandbox endpoints first.
4. Use minimal payloads and explicit timeouts.
5. Record status code, response headers that affect behavior, response body, and rate-limit headers.

Do not test write endpoints against production without approval and rollback.

## File or Data Format

1. Preserve an untouched copy of sample files.
2. Identify extension, magic bytes, encoding, compression, schema, and version.
3. Parse read-only first.
4. For writers, create new output files rather than modifying originals.
5. Validate output by reopening it with an independent parser or the target tool.

## OS Device, USB, HID, or Serial

1. Identify the device and confirm it is the intended target.
2. Capture vendor/product ID, driver, path or port, permissions, and current state.
3. Read descriptors or metadata before opening a data channel.
4. Use read-only diagnostics first.
5. For serial devices, confirm baud rate and protocol from docs before sending data.

Do not send arbitrary bytes to unknown hardware. Treat unknown commands as
write-capable until documented or proven safe.

## Sensor

1. Confirm whether readings may include private or sensitive data.
2. Identify units, sampling rate, calibration, and expected range.
3. Take the smallest read sample possible.
4. Record raw value, converted value, timestamp, and environment context.

## Actuator

1. Treat as `S4`.
2. Prefer documentation extraction, adapter skeletons, and simulation.
3. Require explicit approval for each active command.
4. Confirm safe-stop, limits, interlocks, physical clearance, and rollback.
5. Execute only one bounded action at a time if approved.

## Human-Facing UI

1. Map screens, navigation, selectors, and reversible actions.
2. Prefer read-only inspection and screenshots before clicks or typing.
3. Avoid submitting forms, sending messages, purchases, destructive actions, or irreversible workflows without approval.
4. Use stable selectors and record assumptions.
