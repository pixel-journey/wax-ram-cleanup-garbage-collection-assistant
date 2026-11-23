# Security — RAM estimate

## Closed in tests

| Issue | Behavior |
| --- | --- |
| Byte formula | name 8 + value size |
| Shortfall | max(0, bytes - budget) |
| Bad name | refused |
| Table scan | not performed |

## Attack angles

1. Treating shortfall as a signed buyram.  
2. Claiming tables were scanned or RAM freed.  
3. Confusing this with setrampayer payer moves.

## Honesty limits

Pure estimate. Node billing is authoritative.
