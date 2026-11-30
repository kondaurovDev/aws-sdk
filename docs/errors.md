# Errors

Each command fails only with the exceptions AWS documents for it, plus one catch-all per client.

## Catch one

Every exception is a tagged error, so `catchTag` and `catchTags` work as everywhere in Effect:

```typescript
import { Effect } from "effect"
import { s3 } from "./generated/index.js"

const report = s3.send("get_object", { Bucket: "reports", Key: "q3.pdf" }).pipe(
  // Effect<GetObjectCommandOutput, NoSuchKey | InvalidObjectState | S3Error, S3Client>
  Effect.catchTags({
    NoSuchKey: () => Effect.succeed("no such report"),
    InvalidObjectState: (error) => Effect.succeed(`archived in ${error.cause.StorageClass}`)
  })
)
```

`error.cause` is the original SDK exception, with its own fields.

## Catch the rest

`S3Error` is anything else S3 answers with: an exception not documented for the command, or one the SDK does not know. `code` names it:

```typescript
import { Effect } from "effect"
import { s3 } from "./generated/index.js"

const buckets = s3
  .send("list_buckets")
  .pipe(
    Effect.catchTag("S3Error", (error) =>
      error.code === "AccessDenied" ? Effect.succeed({ Buckets: [] }) : Effect.fail(error)
    )
  )
```

An exception AWS did not document for the command always arrives as `S3Error`, never as a class missing from its type.

## Retry

The SDK retries on its own. To add to that, every error tells you whether it makes sense:

```typescript
import { Effect } from "effect"
import { sqs } from "./generated/index.js"

const queues = sqs
  .send("list_queues")
  .pipe(Effect.retry({ times: 3, while: (error) => error.isRetryable }))
```

## What an error carries

| Field          | Meaning                                              |
| -------------- | ---------------------------------------------------- |
| `_tag`         | Name of the exception, `"S3Error"` for the catch-all |
| `message`      | Command, exception name and the message from AWS     |
| `cause`        | The original SDK exception                           |
| `command`      | The command that failed                              |
| `isRetryable`  | A retry may help: throttling or a transient failure  |
| `isThrottling` | Too many requests, retry with backoff                |
| `fault`        | `"client"` (4xx) or `"server"` (5xx)                 |
| `statusCode`   | HTTP status                                          |
| `requestId`    | What AWS support asks for                            |
| `code`         | Only on the catch-all: name of the exception         |

## Waiter errors

`waitUntil` fails with one error per client, such as `DynamoDBWaiterError`:

```typescript
import { Effect } from "effect"
import { dynamodb } from "./generated/index.js"

const ready = dynamodb
  .waitUntil("table_exists", { TableName: "users" }, { maxWaitTime: "2 minutes" })
  .pipe(
    Effect.catchTag("DynamoDBWaiterError", (error) =>
      Effect.logError(`${error.waiter}: ${error.state}`, error.reason)
    )
  )
```

`state` is `"TIMEOUT"` when time ran out and `"FAILURE"` when it can no longer succeed. `reason` is the last thing the SDK saw, when it reported one.

## What is not in the error channel

Failures outside the service, such as a lost connection or missing credentials, are defects. Catch them with `Effect.catchDefect` if you have to.
