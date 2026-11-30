---
"@effect-ak/aws-sdk": patch
---

Bundlers leave unused clients out of an import from the generated index. Before, `import { sqs } from "./generated/index.js"` brought every generated client into the bundle. Re-run `gen-aws-sdk` to get it.
