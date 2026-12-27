# @fjell/types · Integration

Defines the TypeScript types for a Fjell Item, its primary or composite key, parent locations and events. Key guards distinguish the two key shapes at runtime.

[npm 5.0.1](https://www.npmjs.com/package/@fjell/types/v/5.0.1) · [Release source](https://github.com/fjellgrunn/types/tree/25e5acc7066c5515742688c3fb4fd65aa0fa864d) · [Manifest](https://github.com/fjellgrunn/types/blob/25e5acc7066c5515742688c3fb4fd65aa0fa864d/package.json)

This branch contains `4.4.1`. The example installs **5.0.1** in a new directory. Use the release source above when inspecting its implementation.

[Install](../guide/usage.md) · [API](../guide/integration.md) · [Verification](../guide/playbooks.md)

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

## Verify the release

1. Use an empty directory and the [example program](https://github.com/fjellgrunn/types/blob/master/docs/types.mjs). Check the output against the expected output.
2. Inspect the dependency tree with `npm ls @fjell/types` and confirm `5.0.1`. Match the installed version to the [release source](https://github.com/fjellgrunn/types/tree/25e5acc7066c5515742688c3fb4fd65aa0fa864d) before comparing behavior.
3. Construct entry 0 in accounts A and B. The keys must differ. Validate numeric 0 separately from the string “0” wherever the domain accepts both types.

## Check the shape of a composite key

An entry needs an account to identify it. The location makes this a composite key. Validate account access and ID types separately.

Save [types.mjs](https://github.com/fjellgrunn/types/blob/master/docs/types.mjs) in an empty directory. Run the following with Node.js 22.14+ or 24 and npm.

```sh
npm install --save-exact @fjell/types@5.0.1
node types.mjs
```

```js
import { isComKey, isPriKey } from "@fjell/types";

const key = {
  kt: "entry", pk: 0,
  loc: [{ kt: "account", lk: "A" }]
};
console.log(isComKey(key), isPriKey(key));
```

Expected output

```text
true false
```

## Related APIs

- [Validate the full key before a lookup](https://getfjell.com/validation.html?language=typescript)
- [Key equality and store behavior](https://getfjell.com/core.html?language=typescript)
- [Selection and access checks](https://getfjell.com/graph.html?language=typescript)

[API reference](https://getfjell.com/types.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-types) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-types) · [Tests](https://getfjell.com/types.html?language=typescript#reference-check)
