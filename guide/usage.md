# @fjell/types · Node.js example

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

[API and application responsibilities](integration.md) · [Verification](playbooks.md)
