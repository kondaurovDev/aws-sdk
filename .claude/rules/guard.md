---
paths:
  - ".claude/hooks/**"
  - ".claude/settings.json"
---

# Intent behind the guarded commands

The guard is a PreToolUse hook, `.claude/hooks/guard.ts` (a rule table, tests beside it: `node --test .claude/hooks/guard.test.ts`), not settings `ask` globs. It only asks; a new guarded command is a rule there plus its case in the test. `allow` rules stay in `.claude/settings.json`.

- `changeset version`, `changeset publish`, `publish` and `pnpm run release` are CI's job, never local. `changeset pre` moves releases between the `next` and `latest` tags.
- `git push` only on an explicit ask in the current exchange; `git reset`, `rebase` and `checkout` can discard work.
- `pnpm install`, `add`, `remove` and `update` change dependencies and the lockfile.
- `pnpm exec`, `pnpm dlx` and `npx` may download and run a package; installed tools are in `node_modules/.bin`.
