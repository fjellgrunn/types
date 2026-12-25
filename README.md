[![Fjell Types · TypeScript. Primary and contained Items.](https://raw.githubusercontent.com/fjellgrunn/.github/852d51c72c2be6148576036a765d66b113c54f45/art/types.jpg)](https://getfjell.com/types.html?language=typescript)

[Field guide](https://getfjell.com/types.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-types) · [Connections](https://getfjell.com/architecture.html?language=typescript#part-types) · [For agents](https://getfjell.com/agents.html)

# @fjell/types

> Choose this when a record needs its parent to be identified. Test entry `0` in two accounts and keep the two keys distinct.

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

