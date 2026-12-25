# Working on @fjell/types

## Match the caller to its version

This checkout of `master` contains 4.4.1. Check the caller's lockfile and resolved package first. If it uses 5.0.1, open the installed `@fjell/types/AGENTS.md` and its adjacent `FJELL_AGENT.json`. For another version, confirm its own declarations and tests before applying guidance.

**[@fjell/types 5.0.1](https://github.com/fjellgrunn/types/blob/25e5acc7066c5515742688c3fb4fd65aa0fa864d/AGENTS.md)** · [Contract](https://github.com/fjellgrunn/types/blob/25e5acc7066c5515742688c3fb4fd65aa0fa864d/FJELL_AGENT.json) · [API](https://github.com/fjellgrunn/types/blob/25e5acc7066c5515742688c3fb4fd65aa0fa864d/agent/api.md) · [Integration](https://github.com/fjellgrunn/types/blob/25e5acc7066c5515742688c3fb4fd65aa0fa864d/agent/use.md) · [Checks](https://github.com/fjellgrunn/types/blob/25e5acc7066c5515742688c3fb4fd65aa0fa864d/agent/verify.md) · [Playbook](https://github.com/fjellgrunn/types/blob/25e5acc7066c5515742688c3fb4fd65aa0fa864d/agent/SKILL.md)

Give a coding assistant the [example](https://github.com/fjellgrunn/example-node/blob/e2e65a79e7de063ed90d258fa3e14faca21c11ce/examples/types.mts) and ask it to read `ComKey` before editing.

> Write two registration keys with the same numeric zero and different teams. Identify what a shape check proves and what still needs validation.

In the [Node.js lab](https://github.com/fjellgrunn/example-node/blob/e2e65a79e7de063ed90d258fa3e14faca21c11ce/README.md), run `node scripts/run.mjs --describe types` before installation. After a reviewed `npm ci` there, use `node scripts/run.mjs --guide types` to verify the installed files. Compile the programs with `npm run build`. Run `npm run example -- types` and compare the result with your prediction.

## Earlier example for 5.0.0

[@fjell/types@5.0.0](https://www.npmjs.com/package/@fjell/types/v/5.0.0) · [source v5.0.0](https://github.com/fjellgrunn/types/tree/33d0bcf046746e91f8fee864c3bb07fd0815b86b) · [field guide](https://getfjell.com/types.html?language=typescript)

Two registrations can share local ID 0 yet name different players. Key types preserve the kind and the nearest parent first.

**When to skip it.** Keep a plain ID when there is one collection and no distinction between an owner and a reference.

## Before editing

**Branch differs.** At the time of this check `master` carried `4.4.1`. Run this earlier example against the release directly above. Recheck exports and tests before changing this branch.

1. Read the [local decision](guide/index.md) and [integration boundaries](guide/integration.md). Confirm the application's actual version and dependencies.
2. Start with the [consumer example](guide/usage.md). Which record owns number zero? Compare the program's last line with the expected observation.
3. Reproduce against the [focused source tests](guide/playbooks.md) and report the exact revision and Node version. Exercise any new behavior in the application as well as in the library.

A type alone cannot check untrusted JSON or grant access.

## Evidence for the change

Compare registration 0 in the 2026 seasons of Harbor and Summit. Match neither by shirt nor by local ID alone.

Include the failing assertion, the smallest change, the passing check and what remains unverified. Keep synthetic fixtures separate from customer data. If you only read the [machine-readable decision](https://getfjell.com/agents/types.json), label the result as a proposal.
