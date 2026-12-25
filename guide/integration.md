# Connecting @fjell/types

**Branch differs.** At the time of this check `master` carried `4.4.1`. Run the example against the release below. Recheck exports and tests before changing this branch.

## Where it fits

Two registrations can share local ID 0 yet name different players. Key types preserve the kind and the nearest parent first. A type alone cannot check untrusted JSON or grant access.

The [example](usage.md) makes one point observable. A player keeps a primary key across clubs. A registration has a composite key with the season first and the club second. Another team can reuse the same local number. The type guards distinguish shapes. Validation of incoming data and authority over the team belong to the application.

## Two connections to consider

| Neighbor | How the application uses it |
| --- | --- |
| [@fjell/validation](https://getfjell.com/validation.html?language=typescript) | A well-typed fixture can still arrive over the wire with a missing owner. Validate the decoded key before a lookup. |
| [@fjell/core](https://getfjell.com/core.html?language=typescript) | When matching two keys, specify whether 0 and "0" may identify the same record. |

These are design choices. The actual direct Fjell relationships in the [release manifest](https://github.com/fjellgrunn/types/blob/33d0bcf046746e91f8fee864c3bb07fd0815b86b/package.json) are listed below.

None.

## Try the boundary in your application

Compare registration 0 in the 2026 seasons of Harbor and Summit. Match neither by shirt nor by local ID alone.

Check an outcome and its side effects separately. Keep the authorization decision with the application. [Read the related chapters](https://getfjell.com/books.html#route-identity) or [run the focused checks](playbooks.md).
