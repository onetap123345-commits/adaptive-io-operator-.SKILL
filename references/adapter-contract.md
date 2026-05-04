# Adapter Contract

Use this reference before creating or improving reusable adapters.

## Adapter Requirements

An adapter should:

- Confirm target identity before acting.
- Validate inputs, required environment, dependencies, credentials, and permissions.
- Expose read-only or dry-run mode when possible.
- Use explicit timeouts and bounded retries.
- Emit clear structured errors.
- Avoid hidden global state.
- Document side effects and rollback expectations.
- Include a smoke test and at least one negative test or replayable validation transcript.

## Evidence Log JSONL

Each line should be one observation:

```json
{
  "target_id": "vendor-model-or-interface",
  "session_id": "timestamp-or-uuid",
  "safety_class": "S0|S1|S2|S3|S4",
  "action": "exact command, request, or procedure",
  "expected": "expected output or state",
  "observed": "actual output or state",
  "result": "success|partial|failure|unsafe",
  "side_effects": "none or exact observed changes",
  "confidence": "low|medium|high",
  "next_hypothesis": "what to try or avoid next"
}
```

## Capability Card YAML

Use capability cards as procedural memory:

```yaml
target_id: ""
interface_type: ""
safety_class: ""
connection_method: ""
prerequisites: []
authentication: ""
safe_read_actions: []
write_or_actuation_actions: []
adapter_path: ""
known_good_example: ""
validation_status: unverified|verified|deprecated
known_failures: []
do_not_use_when: []
last_verified: ""
```

## Discovery Report Template

```markdown
# Discovery Report: <target>

## Summary
## Safety Class
## Target Fingerprint
## Observed Evidence
## Inferred Interface Model
## Safe Read Actions
## Write or Actuation Actions
## Unknowns and Risks
## Recommended Next Experiment
```

## Validation Transcript Template

```markdown
# Validation Transcript: <adapter>

## Preconditions
## Smoke Test
## Negative Test
## Raw Evidence
## Result
## Known Limits
```

## Adapter Comparison

When improving an adapter, compare:

- Safety: lower risk or clearer gates.
- Reliability: higher success rate or fewer state assumptions.
- Speed: lower latency or fewer steps.
- Simplicity: easier operation and maintenance.
- Coverage: supports more verified safe cases.

Do not replace a verified adapter with a faster unverified one.
