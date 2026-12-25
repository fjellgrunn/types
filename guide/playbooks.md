# @fjell/types playbook

[@fjell/types@5.0.0](https://www.npmjs.com/package/@fjell/types/v/5.0.0) · [source v5.0.0](https://github.com/fjellgrunn/types/tree/33d0bcf046746e91f8fee864c3bb07fd0815b86b) · [field guide](https://getfjell.com/types.html?language=typescript)

**Branch differs.** At the time of this check `master` carried `4.4.1`. Run the example against the release below. Recheck exports and tests before changing this branch.

## 1. Decide before adding a dependency

Two registrations can share local ID 0 yet name different players. Key types preserve the kind and the nearest parent first. Keep a plain ID when there is one collection and no distinction between an owner and a reference.

Read the [decision record](https://getfjell.com/agents/types.json) or run `node src/cli.mjs explain types typescript` in [Navigator v0.2.0](https://github.com/fjellgrunn/navigator/tree/v0.2.0). The decision includes a proposed test. An adviser cannot certify the environment where your application will run.

## 2. Reproduce one behavior

Follow [the consumer run](usage.md). Match the package version, source SHA-256 and observation from `node scripts/run.mjs --json types` with the [pinned recipe](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json). If the dependency tree differs, record it before changing any code.

The type guards distinguish shapes. Validation of incoming data and authority over the team belong to the application.

## 3. Check the source

Use Node.js 22.14+ or 24 in a fresh folder. The checked source revision is `33d0bcf046746e91f8fee864c3bb07fd0815b86b`.

~~~sh
git clone --depth 1 --branch v5.0.0 https://github.com/fjellgrunn/types.git inspect-types
cd inspect-types
test "$(git rev-parse HEAD)" = "33d0bcf046746e91f8fee864c3bb07fd0815b86b" || exit 1
npm ci
node node_modules/vitest/vitest.mjs run tests/key/keys.test.ts tests/item/items.test.ts
~~~

This focused run passed **56 tests** on each of Node.js 22.24 and 24.24. The consumer above runs against npm. The tests here exercise a source checkout.

- [tests/key/keys.test.ts](https://github.com/fjellgrunn/types/blob/33d0bcf046746e91f8fee864c3bb07fd0815b86b/tests/key/keys.test.ts)
- [tests/item/items.test.ts](https://github.com/fjellgrunn/types/blob/33d0bcf046746e91f8fee864c3bb07fd0815b86b/tests/item/items.test.ts)

## 4. Extend the exercise

Model a player who changes clubs. Reconstruct the old registration from its saved key and change only the current club on the player. The historical roster must stay put.

This is a proposed application check. Record the setup, inputs, observations and any remaining differences. State whether the backing service was real, emulated or absent.
