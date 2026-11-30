Write all code, comments, commit messages, and documentation in English.

Work on `main` directly: no feature branches or pull requests unless asked for.

Do not run `changeset version` or `changeset publish` locally. CI/CD handles versioning and publishing via OIDC.

## Project overview

`@effect-ak/aws-sdk`: the `gen-aws-sdk` CLI, which generates Effect wrappers for the `@aws-sdk/client-*` packages installed in the user's project. The repository root is the published package; `examples/demo` is the only other workspace project.

- **`src/config`** — `aws-sdk.json`, `package.json` and the JSON Schema (`schema.json`, generated).
- **`src/scan`** — reads the SDK's declaration files with ts-morph into an `SdkModel`.
- **`src/codegen`** — renders an `SdkModel` to TypeScript and writes the files.
- **`src/cli`** — `generate` ties the slices together; `main` is the executable.
- **`test`** — unit tests, laid out like `src`.
- **`examples/demo`** — a consumer project: generates real clients and checks the output with type-level and runtime tests.
- **`scripts/probe-all-clients.ts`** — generates and typechecks every published client.
- **`README.md`** — what it is and how to start, also the npm page; **`docs`** — the rest, a page per task.

Dependency direction: `config` and `scan` know nothing of each other, `codegen` uses the model from `scan`, `cli` uses all three.

The details of each part load from `.claude/rules/` when you touch its files.

## Key conventions

- TypeScript strict mode, ESM only, bundled by tsdown to `dist/cli.mjs`. Node runs the sources directly, so relative imports carry the `.ts` extension.
- TypeScript 7: `tsc` is the native compiler and the `typescript` package has no JavaScript API. ts-morph brings its own compiler.
- The CLI bundles its own Effect. `effect` is a peer dependency only because the generated code imports it; any other bundled dependency fails the build.
- Effect 4 only. Projects on Effect 3 stay on 1.x.
- Expected failures are `Data.TaggedError`s: the CLI prints their message without a stack trace and exits with 1.
- No semicolons, no trailing commas (oxfmt).
- No type assertions (`as`), `any` or non-null `!` in `src` — oxlint enforces it. Narrow first.

## Build & test

```bash
pnpm run ci           # all of the below except probe, in order
pnpm run build        # bundle the CLI into dist
pnpm run generate     # run it in examples/demo; needs a build
pnpm run check        # tsc, here and in the demo; needs generate
pnpm run test         # vitest, here and in the demo; needs generate
pnpm run lint         # oxlint
pnpm run format:check # oxfmt check (pnpm run format to write)
pnpm run probe        # every AWS client, about a minute; needs the network
```

The demo runs the built CLI, so a change in `src` reaches its tests only after `build` and `generate`.

CI: GitHub Actions, Node.js 24, pnpm at the version pinned in `packageManager`; actions pinned to commit SHAs. Publish (changesets, npm provenance) runs after a green Build of `main`.

A change users of the package can notice needs a changeset in `.changeset/`, written for them.

## Guarded commands

`.claude/hooks/guard.ts` asks before releases, `git push`, history rewrites, dependency changes and package runners. Push only on an explicit ask.
