---
paths:
  - "README.md"
  - "docs/**"
---

# The documentation

- `README.md` stays short: what it is, a quick start, links. Details go to the page in `docs/` they belong to.
- The reader uses Effect and AWS and has not seen this tool. Start from what they want to do, in short sentences; internals only in `docs/why.md`.
- Every `typescript` block is a complete file that typechecks in the demo, imports included, with the generated code at `./generated/index.js`.
