# Which record owns number zero?

[@fjell/types@5.0.0](https://www.npmjs.com/package/@fjell/types/v/5.0.0) · [source v5.0.0](https://github.com/fjellgrunn/types/tree/33d0bcf046746e91f8fee864c3bb07fd0815b86b) · [field guide](https://getfjell.com/types.html?language=typescript)

A player keeps a primary key across clubs. A registration has a composite key with the season first and the club second. Another team can reuse the same local number.

## Run with a checked lockfile

Use Node.js 22.14+ or 24. In a fresh parent directory run the following. The lab's checkout contains all sixteen exercises. The standalone variant below installs just this example’s inputs.

~~~sh
git clone --depth 1 --branch v0.1.0 https://github.com/fjellgrunn/example-node.git fjell-node-lab
cd fjell-node-lab
node scripts/run.mjs --describe types
npm ci
npm test
node scripts/run.mjs --json types
~~~

Look for this observation in the JSON result.

> Player mira has registration 0 in Harbor’s 2026 season.

The type guards distinguish shapes. Validation of incoming data and authority over the team belong to the application.

## Run only this program

Start in a new empty directory outside the lab. Save the following as `package.json`. Keep the resulting lockfile for a repeatable run. It pins transitive versions that can change on a new resolution.

~~~json
{
  "name": "club-types",
  "private": true,
  "type": "module",
  "version": "0.0.0",
  "dependencies": {
    "@fjell/types": "5.0.0"
  },
  "devDependencies": {
    "typescript": "5.9.3",
    "@types/node": "22.20.8"
  }
}
~~~

Save [types.mts](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/types.mts) alongside the manifest. This listing matches its source at `a67a9797ed28`.

~~~ts
import assert from "node:assert/strict";
import {
  isPriKey,
  isComKey,
  type ComKey,
  type PriKey,
  type Item,
} from "@fjell/types";

// The player stands alone. A registration belongs to one season and team.
type Registration = Item<"registration", "season", "team"> & {
  key: ComKey<"registration", "season", "team">;
  player: PriKey<"player">;
  shirt: number;
};
const key: Registration["key"] = {
  kt: "registration",
  pk: 0,
  loc: [
    { kt: "season", lk: 2026 },
    { kt: "team", lk: "harbor" },
  ],
};
const player: Registration["player"] = { kt: "player", pk: "mira" };
assert.ok(isPriKey(player));
assert.ok(isComKey(key));
assert.equal(key.pk, 0);
assert.deepEqual(
  key.loc.map((parent) => parent.kt),
  ["season", "team"],
);
console.log("Player mira has registration 0 in Harbor’s 2026 season.");
~~~

The two compiler invocations check Bundler resolution and produce a NodeNext build. Check the audit output, including any advisories below the failure threshold.

~~~sh
npm install --package-lock-only
npm ci
npm ls --all
npm audit --audit-level=high
node node_modules/typescript/bin/tsc types.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --noEmit --module ESNext --moduleResolution Bundler
node node_modules/typescript/bin/tsc types.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --module NodeNext
node build/types.mjs
~~~

Both variants used synthetic data. The stand-alone program prints the observation above. [Try a related failure case](playbooks.md) or [review the integration](integration.md).
