# Buy and sell RAM

> **Trust:** `educational-reference`. `src/buyRam.ts` does not broadcast.

Row byte estimates stay in `src/ram.ts` (8 bytes per field name + value). This page covers **quota vs usage** and the unsigned system actions.

```
free = max(0, ram_quota - ram_usage)
```

Those numbers come from chain `get_account` (family **chain**, not Hyperion). Unsent builder: `getAccount` in `src/api.ts`.

`buyram` spends a WAX quantity and does **not** name a byte count. Do not swap that field with `buyrambytes`. Selling bytes is not an exact refund of a prior buy. Course: [BUYRAM-QUANT.md](BUYRAM-QUANT.md).

## Locked rules

| Case | Result |
| --- | --- |
| quota 10000, usage 7500 | free **2500** |
| shortfall 2000 with free 2500 | `needsBuy` false |
| shortfall 3000 | `needsBuy` true |
| `buyrambytes` 4096 | Unsigned `eosio::buyrambytes` |
| `sellram` 2501 when free 2500 | Refused |
| Cleanup | Not a global table scan |
| `buyram` quant | No `bytes` field on the action |

Payer and receiver on `buyrambytes` may differ (sponsor patterns). Selling is always against the account that holds the quota.

AtomicAssets **ram_payer** moves are a different action set — [wax-atomicassets-v2-action-previews](https://github.com/pixel-journey/wax-atomicassets-v2-action-previews).

## What this page will not claim

- Live RAM price in WAX.
- That deleting someone else's contract rows is possible without auth.
- A broadcast.
