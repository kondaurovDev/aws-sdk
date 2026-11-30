# Configuration

Everything has a default. To change one, create `aws-sdk.json` next to `package.json`:

```json
{
  "$schema": "node_modules/@effect-ak/aws-sdk/schema.json",
  "generate_to": "src/generated",
  "clients": ["s3", "dynamodb"],
  "global": { "region": "us-east-1" }
}
```

| Key             | What it does                                                  | Default                                        |
| --------------- | ------------------------------------------------------------- | ---------------------------------------------- |
| `generate_to`   | Where the code goes, relative to the project root             | `src/generated`                                |
| `clients`       | Which clients to generate, as `s3` or `@aws-sdk/client-s3`    | every `@aws-sdk/client-*` in your dependencies |
| `global.region` | Region of every client, unless its layer is given another one | none, the SDK looks it up                      |

An unknown key is an error: most likely it is a typo.

## Optional packages

Two more packages are picked up when you install them:

| Package                         | What it adds                                  |
| ------------------------------- | --------------------------------------------- |
| `@aws-sdk/s3-request-presigner` | [`s3.presign`](commands.md#presigned-urls)    |
| `@aws-sdk/lib-dynamodb`         | [the `dynamodb_document` module](dynamodb.md) |

## Command line

```sh
gen-aws-sdk            # generate
gen-aws-sdk --verbose  # with debug output
gen-aws-sdk --help
```

When something is wrong, it prints what, exits with code 1 and writes nothing.
