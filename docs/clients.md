# Clients and layers

A command needs an AWS client. You provide it as a [layer](https://effect.website/docs/requirements-management/layers/): a recipe that creates the client and destroys it at the end.

| You need                   | Use                                  |
| -------------------------- | ------------------------------------ |
| One client                 | `s3.S3Client.layer()`                |
| A few                      | `Layer.mergeAll(…)`                  |
| Everything you generated   | `layer()`                            |
| A client you made yourself | `Layer.succeed(s3.S3Client, client)` |

## One client

```typescript
import { Effect } from "effect"
import { s3 } from "./generated/index.js"

const program = s3
  .send("list_buckets")
  .pipe(Effect.provide(s3.S3Client.layer({ region: "eu-central-1" })))
```

The argument is the usual config of the AWS client: region, credentials, `maxAttempts` and so on.

## A few clients

```typescript
import { Layer } from "effect"
import { s3, sqs } from "./generated/index.js"

const aws = Layer.mergeAll(s3.S3Client.layer(), sqs.SQSClient.layer())
```

In [AWS Lambda](lambda.md) this is the one to use.

## Every client

Handy in servers and scripts:

```typescript
import { Effect } from "effect"
import { layer, s3 } from "./generated/index.js"

const program = s3
  .send("list_buckets")
  .pipe(Effect.provide(layer({ s3: { region: "eu-central-1" } })))
```

`layer()` creates all the clients you generated, used or not.

## Your own client

For custom middleware or a client shared with other code:

```typescript
import { S3Client } from "@aws-sdk/client-s3"
import { Layer } from "effect"
import { s3 } from "./generated/index.js"

const client = new S3Client({ region: "eu-central-1" })

const live = Layer.succeed(s3.S3Client, client)
```

You created it, so you destroy it.
