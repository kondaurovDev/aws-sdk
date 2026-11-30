# Why a generator

## How it works

```mermaid
flowchart LR
  subgraph generate["When you run gen-aws-sdk"]
    types["Types of the AWS SDK"] --> tool["gen-aws-sdk"] --> written["src/generated/s3.ts"]
  end
  subgraph run["When your app runs"]
    yours["Your Effect code"] --> generated["src/generated/s3.ts"] --> sdk["AWS SDK client"] --> aws["AWS"]
  end
  written -. "same file" .-> generated
```

`gen-aws-sdk` reads the type declarations of the AWS clients you have installed:

| In the SDK                         | In the generated code        |
| ---------------------------------- | ---------------------------- |
| Command classes                    | Names for `send`             |
| Exception classes                  | Tagged errors                |
| `@throws` in the docs of a command | What that command fails with |
| Paginators and waiters             | `paginate` and `waitUntil`   |

The result is plain TypeScript. Nothing of this package runs in your application.

## What that gives you

- **New services at once.** A new AWS command needs no release here: upgrade the SDK and generate again.
- **Checked on everything.** Every week a [workflow](https://github.com/kondaurovDev/aws-sdk/actions/workflows/probe.yml) generates and typechecks all 450+ published clients.
- **The SDK ecosystem keeps working.** There is a real SDK client inside, so middleware, credential providers, mocks and OpenTelemetry apply unchanged.

The price is one more step: you have to run the generator.

## How it compares

|                      | `@effect-ak/aws-sdk`                                          | [`@effect-aws/*`](https://github.com/floydspace/effect-aws) | [`@distilled.cloud/aws`](https://github.com/alchemy-run/distilled) |
| -------------------- | ------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
| Underneath           | The official SDK you install                                  | The official SDK                                            | Its own runtime, generated from Smithy models                      |
| Where the code lives | In your repository                                            | One published package per client                            | One published package for 200+ services                            |
| Coverage             | Any `@aws-sdk/client-*`, at your version                      | The clients the maintainers publish                         | The services in the package                                        |
| Choose it when       | You use the AWS SDK and want typed errors with no new runtime | The same, without a generation step                         | The AWS SDK is too heavy, as in edge workers                       |
