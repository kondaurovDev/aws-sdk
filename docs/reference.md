# API reference

What a generated module exports, here `s3` from `@aws-sdk/client-s3`. Other clients are the same with their own name: `SQSClient`, `SQSError`, `SQSMethod`.

## Functions

| Export                                         | Returns                                            |                                        |
| ---------------------------------------------- | -------------------------------------------------- | -------------------------------------- |
| `send(command, input?)`                        | `Effect<Output, S3MethodError<command>, S3Client>` | [Commands](commands.md#send-a-command) |
| `paginate(command, input?, options?)`          | `Stream<Output, S3MethodError<command>, S3Client>` | [Pagination](commands.md#pagination)   |
| `waitUntil(waiter, input, { maxWaitTime, … })` | `Effect<void, S3WaiterError, S3Client>`            | [Waiters](commands.md#waiters)         |
| `presign(command, input?, options?)`           | `Effect<string, never, S3Client>`                  | [S3 only](commands.md#presigned-urls)  |

`input` may be left out when no field is required. `paginate` and `waitUntil` exist when the SDK has paginators and waiters for the client.

## Client

| Export                    |                                                               |
| ------------------------- | ------------------------------------------------------------- |
| `S3Client`                | The service that holds the SDK client                         |
| `S3Client.layer(config?)` | Creates the client, destroys it when the layer is released    |
| `S3Client.make(config?)`  | The scoped constructor behind `layer`, for layers of your own |

## Errors

| Export                         |                                                     |
| ------------------------------ | --------------------------------------------------- |
| `NoSuchKey`, `NoSuchBucket`, … | One class per exception of the service              |
| `S3Error`                      | Any other exception of the service, named by `code` |
| `S3WaiterError`                | The awaited state was not reached                   |

Their fields are listed in [Errors](errors.md#what-an-error-carries).

## Types

| Export                                  |                                        |
| --------------------------------------- | -------------------------------------- |
| `S3Method`                              | Names of all commands                  |
| `S3MethodInput<M>`, `S3MethodOutput<M>` | Input and output of a command          |
| `S3MethodError<M>`                      | What a command can fail with           |
| `S3Errors`                              | What any command can fail with         |
| `S3Paginated`                           | Names of the commands `paginate` takes |
| `S3Waiter`, `S3WaiterInput<W>`          | Names of the waiters and their input   |

## index.ts

| Export           |                                           |
| ---------------- | ----------------------------------------- |
| `s3`, `sqs`, …   | Every client as a namespace               |
| `layer(config?)` | One layer with every client               |
| `ClientsConfig`  | Type of its argument, a config per client |
