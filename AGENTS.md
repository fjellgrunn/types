# Working on @fjell/types

[@fjell/types@5.0.0](https://www.npmjs.com/package/@fjell/types/v/5.0.0) · [source v5.0.0](https://github.com/fjellgrunn/types/tree/33d0bcf046746e91f8fee864c3bb07fd0815b86b) · [field guide](https://getfjell.com/types.html?language=typescript)

Two registrations can share local ID 0 yet name different players. Key types preserve the kind and the nearest parent first.

**When to skip it.** Keep a plain ID when there is one collection and no distinction between an owner and a reference.

## Before editing

**Branch differs.** At the time of this check `master` carried `4.4.1`. Run the example against the release below. Recheck exports and tests before changing this branch.

1. Read the [local decision](guide/index.md) and [integration boundaries](guide/integration.md). Confirm the application's actual version and dependencies.
2. Start with the [consumer example](guide/usage.md). Which record owns number zero? Compare the program's last line with the expected observation.
3. Reproduce against the [focused source tests](guide/playbooks.md) and report the exact revision and Node version. Exercise any new behavior in the application as well as in the library.

A type alone cannot check untrusted JSON or grant access.

## Evidence for the change

Compare registration 0 in the 2026 seasons of Harbor and Summit. Match neither by shirt nor by local ID alone.

Include the failing assertion, the smallest change, the passing check and what remains unverified. Keep synthetic fixtures separate from customer data. If you only read the [machine-readable decision](https://getfjell.com/agents/types.json), label the result as a proposal.
