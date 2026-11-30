# Contributing

| Path                           |                                                                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| [src](src)                     | The generator behind the `gen-aws-sdk` CLI                                                                               |
| [test](test)                   | Its unit tests, laid out like `src`                                                                                      |
| [examples/demo](examples/demo) | A consumer project: generates real clients (S3, DynamoDB, SQS) and verifies the output with type-level and runtime tests |
| [scripts](scripts)             | The probe of every published AWS client                                                                                  |

## Development

Requires Node 24 and pnpm 12.

```sh
pnpm install
pnpm run ci        # build → generate the demo clients → format → lint → typecheck → test
```

Or step by step:

```sh
pnpm run build     # bundle the CLI into dist
pnpm run generate  # run it in examples/demo
pnpm run format    # oxfmt, writes; format:check only reports
pnpm run lint      # oxlint
pnpm run check     # tsc, here and in the demo
pnpm run test      # vitest, here and in the demo
```

The source is organized by slice: `config/` (aws-sdk.json), `scan/` (reading the
SDK declarations), `codegen/` (rendering and writing files) and `cli/`. Changes
to the generated code are reviewed through `test/codegen/__snapshots__` and must
pass the demo.

Formatting is `oxfmt` (no semicolons, no trailing commas), linting is `oxlint`:
`src` has no type assertions, `any` or non-null `!`.

After changing `src/config/schema.ts`, run `pnpm run generate:schema`.

`pnpm run probe` generates and typechecks wrappers for every published
`@aws-sdk/client-*` package in a throwaway project (about a minute); the
"Probe All AWS Clients" workflow runs it on pushes to main, pull requests, weekly and on demand,
and opens an issue when a weekly run fails.

## Releasing

Releases go through [changesets](https://github.com/changesets/changesets): add
one with `pnpm changeset`, merge, then merge the release PR it opens. The repo
is in pre-release mode (`next` tag); run `pnpm changeset pre exit` to release
2.0.0 as `latest`.
