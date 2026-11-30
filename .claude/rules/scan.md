---
paths:
  - "src/scan/**"
  - "test/scan/**"
---

# `src/scan`: reading the SDK declarations

- Only declaration files are parsed, without type checking or resolving dependencies. That keeps 450+ clients to seconds; do not reach for the type checker.
- Class names are not reliable. The client is the class extending smithy's `Client`, the base error the one extending smithy's `ServiceException`: `WorkSpacesThinClient` is an aggregated client, Connect has a modeled `InternalServiceException`.
- The errors of a command come from `@throws` in its JSDoc, kept only when the exception class exists.
- `makeMethodName` is public API: changing what it returns renames generated methods, a breaking change.
- `findPackageDir` looks in every parent `node_modules`, for hoisted and workspace installs.
- A document client (`@aws-sdk/lib-dynamodb`) takes its errors and docs from the client it is built on.
- A pitfall found in a real client goes into the fake SDK in `test/fixtures.ts`. After a change here run `pnpm run probe`.
