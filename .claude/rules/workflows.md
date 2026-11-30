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
- `audit.yml` runs `pnpm audit` weekly and reports the same way. GitHub reads no dependencies out of the lockfile, so Dependabot raises no alerts: an empty alert list means nothing. A finding in a nested package is usually fixed by resolving the lockfile anew within the same ranges.
- GitHub disables scheduled workflows after 60 days without activity: `gh workflow enable probe.yml`, the same for `audit.yml`.
- Publish opens the release pull request from the changesets; merging that one publishes. It also dispatches Build and Probe on the release branch, because the checks of a pull request opened by the bot wait for a manual approval.
