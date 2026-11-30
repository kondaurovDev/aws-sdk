# @effect-ak/aws-sdk

[![npm](https://img.shields.io/npm/v/%40effect-ak%2Faws-sdk)](https://www.npmjs.com/package/@effect-ak/aws-sdk)
[![Build](https://github.com/kondaurovDev/aws-sdk/actions/workflows/build.yml/badge.svg?branch=main)](https://github.com/kondaurovDev/aws-sdk/actions/workflows/build.yml)
[![Probe: every AWS client](https://github.com/kondaurovDev/aws-sdk/actions/workflows/probe.yml/badge.svg)](https://github.com/kondaurovDev/aws-sdk/actions/workflows/probe.yml)

Use AWS from [Effect](https://effect.website/), with every error typed.

The AWS SDK does not tell you what a command can fail with. This tool reads it out of the SDK you have installed and generates an Effect wrapper for each client:

```typescript
import { Effect } from "effect"
import { s3 } from "./generated/index.js"

const report = s3.send("get_object", { Bucket: "reports", Key: "q3.pdf" }).pipe(
  // The compiler knows that get_object can fail with NoSuchKey
  Effect.catchTag("NoSuchKey", () => Effect.succeed(undefined))
)
```

- **Typed errors.** Each command lists exactly the exceptions AWS documents for it.
- **Any AWS service.** It works with whatever `@aws-sdk/client-*` packages you install. All 450+ are checked every week.
- **The official SDK underneath.** Credentials, signing and retries stay where they are.
- **Nothing extra at runtime.** The code lands in your repository and imports only `effect` and the SDK.

## Quick start

Install Effect, the AWS clients you need, and the generator:

```sh
pnpm add effect @aws-sdk/client-s3
pnpm add -D @effect-ak/aws-sdk
```

Generate the code into `src/generated`:

```sh
pnpm exec gen-aws-sdk
```

Use it:

```typescript
import { Effect } from "effect"
import { s3 } from "./generated/index.js"

const buckets = s3.send("list_buckets").pipe(
  Effect.map(({ Buckets = [] }) => Buckets.map((bucket) => bucket.Name)),
  Effect.provide(s3.S3Client.layer({ region: "eu-central-1" }))
)

Effect.runPromise(buckets).then(console.log)
```

Version 2 needs Effect 4. With Effect 3, use `@effect-ak/aws-sdk@1`.

## Documentation

**Start here**

- [Getting started](docs/getting-started.md): install, generate, keep it up to date
- [Configuration](docs/configuration.md): `aws-sdk.json`

**Everyday use**

- [Commands](docs/commands.md): calls, pagination, waiters, presigned URLs
- [Errors](docs/errors.md): catch, retry, inspect
- [Clients and layers](docs/clients.md): one client, all of them, or your own
- [DynamoDB documents](docs/dynamodb.md): plain JavaScript values instead of `{ S: "…" }`

**Going to production**

- [AWS Lambda and bundle size](docs/lambda.md)
- [Testing](docs/testing.md)

**Look it up**

- [API reference](docs/reference.md): everything a generated module exports
- [Why a generator](docs/why.md): how it works, how it compares to the alternatives
- [Migrating from 1.x](docs/migrating-from-v1.md)

To work on the generator itself, see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT
