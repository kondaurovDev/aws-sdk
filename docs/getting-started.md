# Getting started

## 1. Install

You need Effect 4, the AWS clients you use, and the generator as a dev dependency:

```sh
pnpm add effect @aws-sdk/client-s3 @aws-sdk/client-sqs
pnpm add -D @effect-ak/aws-sdk
```

## 2. Generate

```sh
pnpm exec gen-aws-sdk
```

It finds every `@aws-sdk/client-*` in your `package.json` and writes one module per client:

```
src/generated/
  index.ts   all clients in one place
  s3.ts
  sqs.ts
```

To change the folder or pick the clients, see [Configuration](configuration.md).

## 3. Use

Every client becomes a namespace with a `send` function. Command names are the AWS ones in snake case: `ListObjectsV2` is `list_objects_v2`.

```typescript
import { Effect } from "effect"
import { s3 } from "./generated/index.js"

const program = s3.send("list_buckets").pipe(
  Effect.map(({ Buckets = [] }) => Buckets.map((bucket) => bucket.Name)),
  Effect.provide(s3.S3Client.layer({ region: "eu-central-1" }))
)
```

`S3Client.layer` creates the AWS client and destroys it when the program ends. See [Clients and layers](clients.md).

## Keep it up to date

Run `gen-aws-sdk` again after you add or upgrade a client. A `prepare` script does it on every install:

```json
{
  "scripts": {
    "prepare": "gen-aws-sdk"
  }
}
```

Files of clients you removed are deleted. Files the generator did not write are never touched.

You can commit the generated code or ignore it in git: the same versions of the SDK and the generator always give the same code.

## Next

- [Commands](commands.md)
- [Errors](errors.md)
