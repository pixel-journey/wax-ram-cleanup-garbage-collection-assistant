# buyram vs buyrambytes

> **Trust:** `educational-reference`. `src/buyRamQuant.ts` does not broadcast or price RAM.

| Action | You specify | You do **not** specify |
| --- | --- | --- |
| `buyram` | `quant` — `digits.8digits WAX` | A byte count. Bytes arrive from the market at execution. |
| `buyrambytes` | Integer `bytes` | A WAX string. Cost is whatever the market charges. |
| `sellram` | Integer `bytes`, ≤ free quota | An exact WAX refund of a prior purchase |

`refusesSwappedFields`, `sellRamIsNotExactRefund`, and `buyRamBytesUnknownUntilExecution` are all true.

Byte quota math and unsigned `buyrambytes` / `sellram` stay in [BUY-SELL-RAM.md](BUY-SELL-RAM.md). Stake refunds are a different table: [px-cpu-eosio-powerup-sponsor-pool](https://github.com/pixel-journey/px-cpu-eosio-powerup-sponsor-pool) [REFUND.md](https://github.com/pixel-journey/px-cpu-eosio-powerup-sponsor-pool/blob/main/REFUND.md).

## What this page will not claim

- A live WAX-per-byte price.
- That selling the same byte count returns the WAX you paid.
- A broadcast.
