# AI handoff — RAM byte estimate

## Non-negotiables

1. Each field name costs **8** bytes plus the value size you pass.
2. `estimateRow(SAMPLE_FIELDS, 20)` → `{ bytes: 32, shortfall: 12 }` where SAMPLE is `owner` and `id` at 8 value bytes each.
3. `estimateRow(SAMPLE_FIELDS, 32)` → shortfall **0**. Exact budget is not a shortfall.
4. Name `BAD` is refused (uppercase is not an Antelope name).
5. Shortfall is `max(0, bytes - budget)`. A shortfall of 12 is **not** a buyram transaction.
6. Does **not** call `get_table_rows` and does not free RAM. `setrampayer` / `setlastpayer` live in the AA v2 action-previews lab.
7. HTTP builders stay `executed: false`. An unsent `buyrambytes` shape is not broadcast.

## Prompt seeds

- "owner+id at 8+8 value bytes with budget 20 — bytes and shortfall?"
- "Budget equals bytes — shortfall?"
- "Refuse uppercase account names."

## Do not

- Scan tables or claim RAM was freed.
- Broadcast buyrambytes from unit tests.
