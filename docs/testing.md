# Testing

The generated code runs a real SDK client, so you can replace AWS at two levels.

## Replace the HTTP layer

The real client runs, only the network is fake. Nothing else to install:

```typescript
import { Effect } from "effect"
import { sqs } from "./generated/index.js"

const test = sqs.SQSClient.layer({
  region: "us-east-1",
  credentials: { accessKeyId: "test", secretAccessKey: "test" },
  requestHandler: {
    handle: async () => ({
      response: {
        statusCode: 200,
        headers: { "content-type": "application/x-amz-json-1.0" },
        body: new TextEncoder().encode(JSON.stringify({ QueueUrls: ["jobs"] }))
      }
    })
  }
})

const queues = sqs.send("list_queues").pipe(Effect.provide(test))
```

## Replace the client

With [aws-sdk-client-mock](https://github.com/m-radzikowski/aws-sdk-client-mock), or any other way to prepare a client:

```typescript
import { S3Client } from "@aws-sdk/client-s3"
import { Layer } from "effect"
import { s3 } from "./generated/index.js"

const client = new S3Client({ region: "us-east-1" })
// mockClient(client).on(ListBucketsCommand).resolves({ Buckets: [] })

const test = Layer.succeed(s3.S3Client, client)
```
