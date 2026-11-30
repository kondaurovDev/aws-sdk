// node --test .claude/hooks/guard.test.ts
import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { test } from "node:test"
import { fileURLToPath } from "node:url"

import { guard } from "./guard.ts"

const asks = [
  "node_modules/.bin/changeset version",
  "pnpm changeset publish",
  "pnpm changeset pre exit",
  "pnpm run version",
  "pnpm run release",
  "pnpm release",
  "pnpm -r publish",
  "npm publish --provenance",
  "git push origin main",
  "cd examples/demo && git push",
  "git -C ../tg-bot-sdk push",
  "git reset --hard HEAD~1",
  "git rebase main",
  "git checkout -- file.ts",
  "pnpm add effect",
  "pnpm -F demo add -D vitest",
  "pnpm install",
  "pnpm i",
  "pnpm exec oxfmt --write .",
  "pnpm dlx tsx script.ts",
  "npx vitest run"
]

const passes = [
  "ls",
  "pnpm run ci",
  "pnpm run build",
  "pnpm run generate",
  "pnpm run generate:schema",
  "pnpm run check",
  "pnpm run test",
  "pnpm run lint",
  "pnpm run format:check",
  "pnpm run probe --version latest",
  "pnpm -F demo run test",
  "pnpm changeset",
  "node_modules/.bin/vitest run -u",
  "node_modules/.bin/changeset status",
  "git status",
  "git switch main",
  "git log --oneline -5",
  "git diff HEAD",
  "git commit -m 'feat: move to stable Effect 4'"
]

for (const command of asks)
  void test(`asks: ${command}`, () => assert.notEqual(guard(command).length, 0))
for (const command of passes)
  void test(`passes: ${command}`, () => assert.deepEqual(guard(command), []))

const run = (stdin: string) =>
  execFileSync(process.execPath, [fileURLToPath(new URL("guard.ts", import.meta.url))], {
    input: stdin
  }).toString()

void test("answers ask over the hook protocol", () => {
  const reply = JSON.parse(
    run(JSON.stringify({ tool_name: "Bash", tool_input: { command: "git push origin main" } }))
  )
  assert.equal(reply.hookSpecificOutput.permissionDecision, "ask")
})

void test("stays silent on a harmless command", () => {
  assert.equal(run(JSON.stringify({ tool_name: "Bash", tool_input: { command: "ls" } })), "")
})

void test("asks on input it cannot read", () => {
  assert.equal(JSON.parse(run("not json")).hookSpecificOutput.permissionDecision, "ask")
})
