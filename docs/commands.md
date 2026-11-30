# Commands

## Send a command

```typescript
import { Effect } from "effect"
import { s3, sqs } from "./generated/index.js"

const program = Effect.gen(function* () {
  // No input needed, so none is asked for
  const { Buckets = [] } = yield* s3.send("list_buckets")

  yield* sqs.send("send_message", {
    QueueUrl: "https://sqs.eu-central-1.amazonaws.com/123456789012/jobs",
    MessageBody: `${Buckets.length} buckets`
  })
})
```

Names, input and output are typed. Your editor shows the AWS documentation of a command as you type its name.

Two things come for free:

- **Cancellation.** Interrupting the effect, for example with `Effect.timeout`, aborts the HTTP request.
- **Tracing.** Each call runs in a span such as `S3.list_buckets`.

## Pagination

`paginate` returns a `Stream` of pages and follows the continuation tokens for you:

```typescript
import { Stream } from "effect"
import { s3 } from "./generated/index.js"

const keys = s3.paginate("list_objects_v2", { Bucket: "reports" }).pipe(
  Stream.flatMap((page) => Stream.fromIterable(page.Contents ?? [])),
  Stream.map((object) => object.Key),
  Stream.runCollect
)
```

Take only what you need: leaving the stream early aborts the request in flight.

The third argument sets the page size and the starting point: `{ pageSize: 100, startingToken }`.

## Waiters

`waitUntil` polls until AWS reports the state you wait for:

```typescript
import { Effect } from "effect"
import { dynamodb } from "./generated/index.js"

const createUsers = Effect.gen(function* () {
  yield* dynamodb.send("create_table", {
    TableName: "users",
    AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
    KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
    BillingMode: "PAY_PER_REQUEST"
  })
  yield* dynamodb.waitUntil("table_exists", { TableName: "users" }, { maxWaitTime: "2 minutes" })
})
```

If the state is not reached, it fails with a [waiter error](errors.md#waiter-errors). `minDelay` and `maxDelay` set how often it polls.

## Presigned URLs

Install `@aws-sdk/s3-request-presigner` and generate again:

```typescript
import { s3 } from "./generated/index.js"

const url = s3.presign("get_object", { Bucket: "reports", Key: "q3.pdf" }, { expiresIn: 3600 })
```

`expiresIn` is in seconds, 15 minutes by default. The URL is signed locally, AWS is not called.
