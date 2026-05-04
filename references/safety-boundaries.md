# Safety Boundaries

Use this reference before any interaction that may involve a device, credential,
external service, production environment, write operation, or physical side
effect.

## Safety Classes

| Class | Scope | Gate |
| --- | --- | --- |
| `S0` | Documentation, schemas, manuals, examples, source code | Safe to read and summarize. |
| `S1` | Sandboxed or local software, read-only probes | Use dry runs, timeouts, and read-only commands. |
| `S2` | Local read-only hardware or OS device inspection | Confirm device identity and read-only behavior before probing. |
| `S3` | Write-capable software, remote APIs, production-like services | Require user approval, credentials review, rollback plan, and rate limits. |
| `S4` | Physical actuation, safety-critical systems, irreversible physical effects | Require explicit approval for each active action; refuse or stop if safe control cannot be established. |

## Stop Conditions

Stop and ask for user direction when:

- The target cannot be uniquely identified.
- The action could write, actuate, delete, transmit, purchase, unlock, move,
  heat, cool, dose, power-cycle, or affect physical state.
- The system may be production, customer-facing, safety-critical, medical,
  vehicle-related, industrial, financial, or legally regulated.
- Credentials, ownership, permission, or rate limits are unclear.
- The user wants bypassing, evasion, unauthorized access, or removal of safety controls.
- A failed experiment leaves the system in an unknown state.

## Approval Checklist

Before `S3` or `S4`, confirm:

- Target identity and ownership.
- Exact proposed action.
- Expected effect and possible side effects.
- Rollback or safe-stop plan.
- Maximum attempts, timeout, and rate limit.
- Whether credentials are required and where they come from.
- Whether the environment is sandbox, staging, local, or production.

## Safe Defaults

- Prefer passive reading over active probing.
- Prefer dry-run flags, validation endpoints, test fixtures, and simulated data.
- Prefer one variable per experiment.
- Prefer bounded commands with explicit targets, not broad scans.
- Avoid persistence, startup hooks, background daemons, and auto-retry loops unless explicitly requested and safe.
- Preserve raw logs because they are evidence, not noise.

## Physical Systems

Treat motors, relays, locks, heaters, pumps, lab equipment, drones, cameras,
microphones, vehicles, medical devices, industrial equipment, and power control
as at least `S4` when active operation is possible.

For `S4`, the useful output is often a plan, adapter skeleton, or read-only
diagnostic report rather than live operation. Do not perform active control
unless the user explicitly approves the exact action and the environment is safe.
