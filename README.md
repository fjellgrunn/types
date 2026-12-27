# @fjell/types

Defines the TypeScript types for a Fjell Item, its primary or composite key, parent locations and events. Key guards distinguish the two key shapes at runtime.

[npm 5.0.1](https://www.npmjs.com/package/@fjell/types/v/5.0.1) · [Release source](https://github.com/fjellgrunn/types/tree/25e5acc7066c5515742688c3fb4fd65aa0fa864d) · [Manifest](https://github.com/fjellgrunn/types/blob/25e5acc7066c5515742688c3fb4fd65aa0fa864d/package.json)

This branch contains `4.4.1`. The example installs **5.0.1** in a new directory. Use the release source above when inspecting its implementation.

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

## Represent records and keys

Use PriKey for a record identified by kind and ID. For a child record, use ComKey and include the ordered locations of all its parents. An independent reference stays outside the key.

| API | Use |
| --- | --- |
| `Item` | Describe the record returned by an operation. Keep its key and data together. |
| `PriKey`, `ComKey` | Represent a primary identity or a contained identity with its locations. |
| `isPriKey`, `isComKey` | Narrow a value by key shape before applying domain validation. |

The TypeScript compiler cannot validate data that arrived over HTTP. Parse the ID types and validate ancestor order before using a key.

## Application checks

Construct entry 0 in accounts A and B. The keys must differ. Validate numeric 0 separately from the string “0” wherever the domain accepts both types.

## Documentation

[API reference](https://getfjell.com/types.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-types) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-types) · [Tests](https://getfjell.com/types.html?language=typescript#reference-check)

[Integration and tests](https://github.com/fjellgrunn/types/blob/master/docs/README.md) · [More examples](https://getfjell.com/example-node.html#sample-types) · [Agent guide](https://getfjell.com/agents.html#guide-types)

## Source branch

The notes below refer to the earlier source line in this branch (`4.4.1`). For the npm API and installation command, use the version listed above.

<details>
<summary>Earlier API notes and migration details</summary>

## Installation

```bash
npm install @fjell/types
```

## Usage

```typescript
import type { PriKey, ComKey } from '@fjell/types';

const account: PriKey<'account'> = { kt: 'account', pk: 'acct-7' };
const entry: ComKey<'entry', 'statement', 'account'> = {
  kt: 'entry',
  pk: 0,
  loc: [
    { kt: 'statement', lk: '2026-11' },
    { kt: account.kt, lk: account.pk },
  ],
};

console.log(entry.pk, entry.loc[0].lk, entry.loc[1].lk);
```

The location list starts with the nearest parent. Reuse entry number `0` under a different statement and the full key changes.

</details>
