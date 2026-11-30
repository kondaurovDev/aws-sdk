---
paths:
  - ".github/**"
  - "scripts/**"
  - ".changeset/**"
---

# CI, the probe and releases

- `build.yml` and `probe.yml` run with a read-only token; a job that writes declares its own `permissions`. The probe installs every AWS client, so it must not hold a write token.
- Pass inputs to `run` through `env`, not `${{ }}` in the script.
- pnpm forwards `--` to the script, so `pnpm run probe --version x` takes no separator. With one, every scheduled run failed for two months.
- The probe checks the latest `@aws-sdk/client-*` against the Effect version of the `effect` catalog in `pnpm-workspace.yaml`. A weekly run that fails opens an issue, or comments on the open one.
- GitHub disables scheduled workflows after 60 days without activity: `gh workflow enable probe.yml`.
- Publish opens the release pull request from the changesets; merging that one publishes. It also dispatches Build and Probe on the release branch, because the checks of a pull request opened by the bot wait for a manual approval.
