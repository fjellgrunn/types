# @fjell/types · Integration

[npm 5.0.1](https://www.npmjs.com/package/@fjell/types/v/5.0.1) · [Release source](https://github.com/fjellgrunn/types/tree/25e5acc7066c5515742688c3fb4fd65aa0fa864d) · [Manifest](https://github.com/fjellgrunn/types/blob/25e5acc7066c5515742688c3fb4fd65aa0fa864d/package.json)

This branch contains `4.4.1`. The example installs **5.0.1** in a new directory. Use the release source above when inspecting its implementation.

## Represent records and keys

Use PriKey for a record identified by kind and ID. For a child record, use ComKey and include the ordered locations of all its parents. An independent reference stays outside the key.

| API | Use |
| --- | --- |
| `Item` | Describe the record returned by an operation. Keep its key and data together. |
| `PriKey`, `ComKey` | Represent a primary identity or a contained identity with its locations. |
| `isPriKey`, `isComKey` | Narrow a value by key shape before applying domain validation. |

The TypeScript compiler cannot validate data that arrived over HTTP. Parse the ID types and validate ancestor order before using a key.

## Direct dependencies

The [release manifest](https://github.com/fjellgrunn/types/blob/25e5acc7066c5515742688c3fb4fd65aa0fa864d/package.json) has no direct Fjell runtime dependencies.

## Related APIs

- [Validate the full key before a lookup](https://getfjell.com/validation.html?language=typescript)
- [Key equality and store behavior](https://getfjell.com/core.html?language=typescript)
- [Selection and access checks](https://getfjell.com/graph.html?language=typescript)

[Run the example](usage.md) · [Verify the result](playbooks.md)
