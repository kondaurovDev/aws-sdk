import { fileURLToPath } from "node:url"
import { rolldown } from "rolldown"
import { describe, expect, it } from "vitest"

const generated = fileURLToPath(new URL("../src/generated/", import.meta.url))

/** Generated modules and AWS clients left in the bundle of `code`, a file of the generated directory. */
const bundle = async (code: string, options?: { readonly sideEffects: false }) => {
  const entry = `${generated}entry.ts`
  const build = await rolldown({
    input: entry,
    platform: "node",
    logLevel: "silent",
    // What `"sideEffects": false` in the package.json of a project does
    ...(options && {
      treeshake: { moduleSideEffects: [{ test: /\/src\/generated\//, sideEffects: false }] }
    }),
    plugins: [
      {
        name: "virtual-entry",
        resolveId: (id) => (id === entry ? id : null),
        load: (id) => (id === entry ? code : null)
      }
    ]
  })
  const { output } = await build.generate({ format: "esm", codeSplitting: false })
  await build.close()
  const modules = output.flatMap((file) =>
    file.type === "chunk"
      ? Object.entries(file.modules).flatMap(([id, { renderedLength }]) =>
          renderedLength > 0 ? [id] : []
        )
      : []
  )
  const matching = (pattern: RegExp) => [
    ...new Set(modules.flatMap((id) => pattern.exec(id)?.[1] ?? []))
  ]
  return {
    modules: matching(/\/src\/generated\/(?!entry)([\w-]+)\.ts$/).sort(),
    clients: matching(/\/@aws-sdk\/((?:client|lib)-[\w-]+)\//).sort()
  }
}

describe("bundling", () => {
  const sqsOnly = `
    import { sqs } from "./index.js"
    export const program = sqs.send("list_queues")
    export const live = sqs.SQSClient.layer()
  `

  it("leaves the clients that are not used out of an import from the index", async () => {
    const { modules, clients } = await bundle(sqsOnly)
    // lib-dynamodb does not declare itself free of side effects, so bundlers
    // keep it, and the client it imports, wherever it is imported
    expect(modules).toEqual(["dynamodb-document", "sqs"])
    expect(clients).toEqual(["client-dynamodb", "client-sqs", "lib-dynamodb"])
  })

  it("leaves the document client out too when the project declares no side effects", async () => {
    const { modules, clients } = await bundle(sqsOnly, { sideEffects: false })
    expect(modules).toEqual(["sqs"])
    expect(clients).toEqual(["client-sqs"])
  })

  it("brings every client with the shared layer", async () => {
    const { clients } = await bundle(
      `
        import { layer } from "./index.js"
        export const live = layer()
      `,
      { sideEffects: false }
    )
    expect(clients).toEqual(["client-dynamodb", "client-s3", "client-sqs", "lib-dynamodb"])
  })
})
