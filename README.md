# A byte estimate, not a scan

**Trust label:** `educational-reference`  
**Catalog:** `wax-ecosystem-blueprint-catalog` (private index; not this public course)

8 bytes per field name plus the value size. One unsigned buyrambytes for the shortfall. No table is scanned.

Free bytes = `ram_quota - ram_usage`. Never sell more than free. Course: [BUY-SELL-RAM.md](./BUY-SELL-RAM.md). Headroom sell + shortfall buy: [docs/RAM-PLAN.md](./docs/RAM-PLAN.md). `buyram` spends WAX and does not name bytes; a sale is not an exact refund: [BUYRAM-QUANT.md](./BUYRAM-QUANT.md).

The course is [EDUCATION.md](./EDUCATION.md). `setrampayer` / `setlastpayer` are a different function, in `wax-atomicassets-v2-action-previews`. This file does not move a payer.

The earlier README described a live product. This tree does not ship that.

Two fields with a value size of `0` still cost `16` bytes. [EMPTY-STILL-COSTS-EIGHT.md](EMPTY-STILL-COSTS-EIGHT.md).

## What is actually in the repo

| Piece | Role |
| --- | --- |
| `src/ram.ts` | Field byte estimates |
| `src/buyRam.ts` | Free RAM, buyrambytes, sellram shapes |
| `src/ramPlan.ts` | Headroom sell + shortfall buy planners |
| `src/buyRamQuant.ts` | `buyram` WAX quantity; not interchangeable with bytes |
| `src/ram.test.ts` | The claims in the verification log |
| `src/usecases.ts` | HTTP requests, built and not sent |
| `src/Demo.tsx` | Offline page |

`npm test` runs the rules. `npm run dev` opens the page.

## Queries and unsigned transactions

`executed` is false. This repo did not call any host. One use case includes an unsigned action. It is not broadcast.
