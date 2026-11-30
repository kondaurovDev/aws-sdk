# Migrating from 1.x

1. Upgrade to Effect 4 and to `@effect-ak/aws-sdk@2`.
2. Run `gen-aws-sdk`.
3. Change the code that uses it:

| 1.x                        | 2.x                                          |
| -------------------------- | -------------------------------------------- |
| `make(command, input)`     | `send(command, input)`                       |
| `error.$is("NoSuchKey")`   | `Effect.catchTag("NoSuchKey", …)`            |
| `S3Error<M>`               | `S3MethodError<M>`, a union of tagged errors |
| `S3Client.Default(config)` | `S3Client.layer(config)`                     |
| `AllClientsDefault`        | `layer()`                                    |

The `postinstall` hook is gone: run `gen-aws-sdk` yourself, for example from a `prepare` script.

Staying on Effect 3? Keep `@effect-ak/aws-sdk@1`.
