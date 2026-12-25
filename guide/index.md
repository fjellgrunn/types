# @fjell/types in a team roster

[@fjell/types@5.0.0](https://www.npmjs.com/package/@fjell/types/v/5.0.0) · [source v5.0.0](https://github.com/fjellgrunn/types/tree/33d0bcf046746e91f8fee864c3bb07fd0815b86b) · [field guide](https://getfjell.com/types.html?language=typescript)

**Branch differs.** At the time of this check `master` carried `4.4.1`. Run the example against the release below. Recheck exports and tests before changing this branch.

## Which record owns number zero?

A player keeps a primary key across clubs. A registration has a composite key with the season first and the club second. Another team can reuse the same local number.

| Decision | Criterion |
| --- | --- |
| Choose this library | Two registrations can share local ID 0 yet name different players. Key types preserve the kind and the nearest parent first. |
| Keep it simpler | Keep a plain ID when there is one collection and no distinction between an owner and a reference. |
| Responsibility of the caller | A type alone cannot check untrusted JSON or grant access. |

## Choose a starting point

- [Run one program](usage.md) from a clean consumer. Expected result — Player mira has registration 0 in Harbor’s 2026 season.
- [Trace the interfaces](integration.md) to see what belongs in the surrounding application.
- [Check the source and plan a failure case](playbooks.md) against the verified release.
- [Read the field books](https://getfjell.com/books.html#route-identity) · Should this be an Item, a PItem or a CItem?

[Decision data](https://getfjell.com/agents/types.json) · [All sixteen exercises](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json)
