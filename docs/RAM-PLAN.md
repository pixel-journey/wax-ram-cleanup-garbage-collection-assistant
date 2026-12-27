# RAM sell headroom and shortfall buy

> **Trust:** `educational-reference`. `src/ramPlan.ts` does not broadcast.

| Planner | Result |
| --- | --- |
| `planSellWithHeadroom` | Clamps sell to `free - headroom` (default **1024** bytes) |
| `planBuyShortfall` | Buys `max(0, shortfall - free)` via `buyrambytes` |
| Zero plan | `action: null`, still `executed: false` |

Shapes still refuse selling more than free ([BUY-SELL-RAM.md](../BUY-SELL-RAM.md)). `buyram` WAX quantity is a different action ([BUYRAM-QUANT.md](../BUYRAM-QUANT.md)).

## Why headroom

Selling **all** free bytes can leave the next row insert or offer unable to allocate. The default 1 KiB is a teaching buffer, not a chain constant — re-check against your contract sizes.

## Host submit

```ts
const plan = planSellWithHeadroom({ account: "alice", snap, wantSell: 5000 });
if (!plan.ok) throw new Error(plan.reason);
if (plan.action) {
  // await session.transact({ actions: [plan.action] });
}
```

Refresh `get_account` after inclusion; quota/usage lag on some UIs.

## What this page will not claim

- Live WAX RAM market price.
- That 1024 bytes is enough for every contract write.
- A broadcast from this repository.
