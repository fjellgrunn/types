[![Fjell Types · TypeScript. Primary and contained Items.](https://raw.githubusercontent.com/fjellgrunn/.github/852d51c72c2be6148576036a765d66b113c54f45/art/types.jpg)](https://getfjell.com/types.html?language=typescript)

[Field guide](https://getfjell.com/types.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-types) · [Connections](https://getfjell.com/architecture.html?language=typescript#part-types) · [For agents](https://getfjell.com/agents.html)

# @fjell/types

## Which record owns number zero?

**[@fjell/types@5.0.0](https://github.com/fjellgrunn/types/tree/33d0bcf046746e91f8fee864c3bb07fd0815b86b) · Node.js 22 + 24**

Player mira has registration 0 in Harbor’s 2026 season.

[Run the example](guide/usage.md) · [View source](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/types.mts) · [Agent playbook](guide/playbooks.md) · [When to use it](guide/index.md)

The type guards distinguish shapes. Validation of incoming data and authority over the team belong to the application.

Core types and interfaces for the Fjell ecosystem. This package contains pure type definitions with zero runtime dependencies.

## Installation

```bash
npm install @fjell/types
```

## Usage

```typescript
import { Item, PriKey, ComKey } from '@fjell/types';

// Use types in your code
const myKey: PriKey<'user'> = {
  kt: 'user',
  pk: 'my-pk'
};
```
