# Sources

| Source | Use |
| --- | --- |
| [WAX accounts and resources](https://docs.wax.io/build/core-concepts/accounts) | Official RAM is billed by the node |
| [AA v2 action previews](https://github.com/pixel-journey/wax-atomicassets-v2-action-previews) | `setrampayer` / `setlastpayer` (different product) |

## Locked by tests

- 8 bytes per field name + value size.
- SAMPLE_FIELDS (`owner`, `id` at 8 value bytes each) → 32 bytes; shortfall 12 at budget 20.
- Antelope names: `[a-z1-5.]{1,12}` with no leading, trailing, or doubled dot.
- Not a table scan. Not a free-RAM action.
