# Education — a byte estimate, not a scan

> **Rung:** `npm test` passes. Each field name costs 8 bytes plus the value size you pass. Does **not** call `get_table_rows` and does **not** free RAM.  
> **The test is the rule.** Official billing is node-side: [WAX accounts and resources](https://docs.wax.io/build/core-concepts/accounts).

## Learning outcomes

| Level | After this file |
| --- | --- |
| Beginner | Estimate SAMPLE_FIELDS at budget 20 vs 32 |
| Intermediate | Explain name costs and shortfall formula |
| Masterclass | Separate the estimate from buyram / cleanup |

---

## Beginner — one scene

`SAMPLE_FIELDS`: `owner` (8 value bytes) and `id` (8 value bytes).

| Call | Locked result |
| --- | --- |
| `estimateRow(SAMPLE_FIELDS, 20)` | `{ bytes: 32, shortfall: 12 }` |
| `estimateRow(SAMPLE_FIELDS, 32)` | shortfall `0` |
| name `BAD` | not ok — uppercase refused |

`32 = (8+8) + (8+8)`. Shortfall is `max(0, bytes - budget)`.

```bash
npm test
```

---

## Intermediate

| Rule | Detail |
| --- | --- |
| Field name cost | 8 bytes teaching constant |
| Value size | caller argument |
| Account names | `[a-z1-5.]{1,12}` — no leading/trailing/doubled `.` |

### Attack → test

| Attack | Lab behavior |
| --- | --- |
| Treat shortfall as buyram | not a transaction |
| Uppercase name | refused |
| Claim RAM was freed | estimate only |

### Exercises

1. SAMPLE at budget 20 — shortfall? (**12**.)  
2. Exact budget 32 — shortfall? (**0**.)  
3. Does this free RAM? (**No**.)

---

## An empty value still costs 8

Two fields with value size `0` are `16` bytes. A budget of `31` against the sample `32` is shortfall `1` and spare `0`. [EMPTY-STILL-COSTS-EIGHT.md](EMPTY-STILL-COSTS-EIGHT.md).

## Masterclass

NeftyBlocks RAM recovery is a different product: [wax-neftyblocks-RAM-sweeper](https://github.com/pixel-journey/wax-neftyblocks-RAM-sweeper). This file never withdraws balances.

---

## What this course will not teach

- Live table scans
- Automatic `buyram` / `sellram`
- That the estimate matches every node’s billable size
