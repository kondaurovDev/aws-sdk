---
paths:
  - "src/codegen/**"
  - "test/codegen/**"
  - "examples/demo/**"
---

# `src/codegen`: the generated code

- The generated code imports only `effect` and the AWS SDK; nothing from this package runs in the user's application.
- A change to the templates shows up in `test/codegen/__snapshots__`. Review that diff as the public API it is; update it with `node_modules/.bin/vitest run -u` only when it is intended.
- It must typecheck in strict projects: the demo and the probe use `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess` and `verbatimModuleSyntax`.
- A section appears only when the client has it: `paginate`, `waitUntil`, `presign` and their imports are left out otherwise.
- Top-level names must not collide with SDK exception names, hence the camelCase `s3Exception`.
- Nothing at the top level may look like a side effect, or an import from the index keeps every client in the bundle: calls carry `PURE`, tables of `Sdk.X` go through `pureTable`. `bundle.test.ts` in the demo checks it with rolldown, stricter than esbuild.
- Inputs and outputs are never logged: they may contain secrets.
- `GENERATED_MARKER` is the first line of every file. `writeFiles` deletes stale files that start with it, touches nothing else, and leaves unchanged files alone; changing the marker orphans the files of earlier versions.
- `examples/demo/src/generated` is not tracked; `pnpm run generate` recreates it.
- A new feature of the generated code gets a type-level test (`types.test.ts`) and a runtime one in the demo. `fake-aws.ts` answers the HTTP requests of real SDK clients, so no AWS account is involved.
