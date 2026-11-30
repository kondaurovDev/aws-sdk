# DynamoDB documents

The plain DynamoDB client speaks in typed attributes: `{ id: { S: "42" } }`. The document client takes plain JavaScript values instead.

Install it next to the DynamoDB client and generate again:

```sh
pnpm add @aws-sdk/client-dynamodb @aws-sdk/lib-dynamodb
pnpm exec gen-aws-sdk
```

```typescript
import { Effect } from "effect"
import { dynamodb_document, layer } from "./generated/index.js"

const user = dynamodb_document.send("get", { TableName: "users", Key: { id: "42" } }).pipe(
  Effect.map(({ Item }) => Item),
  Effect.provide(layer())
)
```

The commands are those of `@aws-sdk/lib-dynamodb`: `get`, `put`, `query`, `batch_write` and so on. The errors are the DynamoDB ones, typed per command as usual.

## Layers

The document client wraps the DynamoDB client. `layer()` connects the two. By hand:

```typescript
import { Layer } from "effect"
import { dynamodb, dynamodb_document } from "./generated/index.js"

const live = dynamodb_document.DynamoDBDocumentClient.layer({
  marshallOptions: { removeUndefinedValues: true }
}).pipe(Layer.provide(dynamodb.DynamoDBClient.layer()))
```

The argument says how JavaScript values are converted.
