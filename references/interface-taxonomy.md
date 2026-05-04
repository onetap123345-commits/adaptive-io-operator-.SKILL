# Interface Taxonomy

Use this reference to classify the target and choose a discovery playbook.

## Target Classes

| Type | Examples | First Useful Evidence |
| --- | --- | --- |
| Documentation-only | Manuals, README files, protocol docs, examples | Version, commands, schemas, warnings, examples. |
| CLI/tooling | Binaries, shell commands, SDK tools | `--help`, subcommands, config paths, exit codes. |
| Network API | REST, OpenAPI, GraphQL, RPC, WebSocket | Schema, auth model, base URL, rate limits, safe read endpoints. |
| File or data format | Logs, binary formats, exports, configs | Magic bytes, sample files, schema, parser docs. |
| OS device | USB, HID, serial port, printer, scanner | Vendor ID, product ID, driver, port, permissions. |
| Sensor | Temperature, camera, microphone, GPS, ADC | Read method, units, sampling rate, calibration, privacy impact. |
| Actuator | Motor, relay, lock, pump, heater, robot | Command set, safe-stop, limits, interlocks, physical risk. |
| Human-facing UI | Browser app, desktop UI, accessibility tree | Navigation map, stable selectors, reversible actions. |

## Fingerprint Fields

Capture enough identity to avoid acting on the wrong target:

- Human-readable name and model.
- Vendor, version, firmware, API version, or binary version.
- Connection method: path, port, URL, bus, file, process, or UI.
- Host OS, driver, runtime, and relevant environment variables.
- Authentication context or permission boundary.
- Source of documentation or schema.
- Current state and whether it is safe to modify.

## Evidence Labels

Use these labels in discovery reports and capability cards:

- `observed`: directly seen in command output, docs, schema, logs, or state.
- `inferred`: reasoned from evidence but not directly verified.
- `unknown`: not yet known or unsafe to test.

Do not promote `inferred` behavior into an adapter without validation.

## Classification Heuristics

- If it can change remote state, classify at least `S3`.
- If it can change physical state, classify at least `S4`.
- If identity is ambiguous, stop before probing.
- If documentation contains warnings, copy the warning into the discovery report.
- If the same interface has read and write actions, split safe read probes from write actions.
