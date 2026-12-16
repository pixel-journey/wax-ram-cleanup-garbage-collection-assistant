# A value of zero bytes still costs the name

Each field is `8` plus the value size you pass. The `8` is the name. It is not optional.

| Fields | Value bytes | Estimate |
| --- | --- | --- |
| `owner` 0, `id` 0 | `0` | `16` |
| `owner` 8, `id` 8 | `16` | `32` |

Counting only the values undercounts the empty pair by `16` and the sample pair by `16`. Half of the sample bill is the names.

A budget of `31` against the sample `32` has shortfall `1` and spare `0`. They are not both positive. An exact budget of `16` on the empty pair has shortfall `0` and spare `0`. Exact is not spare.

This is not a table scan and not a RAM buy.
