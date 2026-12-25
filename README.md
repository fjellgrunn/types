[![Fjell Types · TypeScript. Primary and contained Items.](https://raw.githubusercontent.com/fjellgrunn/.github/852d51c72c2be6148576036a765d66b113c54f45/art/types.jpg)](https://getfjell.com/types.html?language=typescript)

[Field guide](https://getfjell.com/types.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-types) · [Connections](https://getfjell.com/architecture.html?language=typescript#part-types) · [For agents](https://getfjell.com/agents.html)

# @fjell/types

> Choose this when a record needs its parent to be identified. Test entry `0` in two accounts and keep the two keys distinct.

**Working with a coding agent?** This branch carries 4.4.1. For [@fjell/types 5.0.1](https://github.com/fjellgrunn/types/blob/25e5acc7066c5515742688c3fb4fd65aa0fa864d/AGENTS.md), open the [contract](https://github.com/fjellgrunn/types/blob/25e5acc7066c5515742688c3fb4fd65aa0fa864d/FJELL_AGENT.json) and the [tested example](https://github.com/fjellgrunn/example-node/blob/e2e65a79e7de063ed90d258fa3e14faca21c11ce/examples/types.mts). [Choose the matching guide](AGENTS.md) before asking for a change. The example below uses 5.0.0.

## Which record owns number zero?

**[@fjell/types@5.0.0](https://github.com/fjellgrunn/types/tree/33d0bcf046746e91f8fee864c3bb07fd0815b86b) · Node.js 22 + 24**

Player mira has registration 0 in Harbor’s 2026 season.

[Run the example](guide/usage.md) · [View source](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/types.mts) · [Agent playbook](guide/playbooks.md) · [When to use it](guide/index.md)

The type guards distinguish shapes. Validation of incoming data and authority over the team belong to the application.

> At verification, this branch carried 4.4.1. Use the linked tag to reproduce @fjell/types@5.0.0.

Core types and interfaces for the Fjell ecosystem. This package contains pure type definitions with zero runtime dependencies.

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

