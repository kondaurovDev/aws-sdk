---
paths:
  - "src/config/**"
  - "test/config/**"
  - "schema.json"
---

# `src/config`: `aws-sdk.json`

- `schema.json` is generated from `src/config/schema.ts` and published. After changing the schema run `pnpm run generate:schema`; a test compares the two.
- Unknown keys are rejected: most likely they are typos.
- The options are documented in `docs/configuration.md`, keep both in step.
