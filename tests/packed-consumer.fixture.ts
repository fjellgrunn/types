import type { Coordinate, ItemQuery, PriKey } from '@fjell/types';
import type { PriKey as KeySubpath } from '@fjell/types/key';

const key: PriKey<'member'> = { kt: 'member', pk: 'id1' };
const subpathKey: KeySubpath<'member'> = key;
const coordinate: Coordinate<'member'> = { kta: [subpathKey.kt], scopes: [] };
const query: ItemQuery = {};
void coordinate;
void query;

// @ts-expect-error: key discriminator must match the declared item type.
const wrong: PriKey<'member'> = { kt: 'other', pk: 'id1' };
void wrong;
