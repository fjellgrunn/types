#!/usr/bin/env bash
set -euo pipefail
root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
consumer="$(mktemp -d)"
trap 'rm -rf -- "$consumer"' EXIT

if [[ $# == 0 ]]; then
  cd "$root"
  npm pack --ignore-scripts --pack-destination "$consumer"
  set -- "$consumer"/*.tgz
fi
[[ $# == 1 && -f "$1" ]]
archive="$(realpath -- "$1")"
cp "$root/tests/packed-consumer.fixture.ts" "$consumer/contract.ts"

cd "$consumer"
printf '%s\n' '{"name":"fjell-types-packed-consumer","version":"0.0.0","private":true,"type":"module"}' > package.json
npm install --ignore-scripts --no-audit --no-fund --save-exact "$archive"
runtime=$(node --input-type=module <<'JS'
for (const subpath of ['', '/item', '/key', '/query', '/operations', '/Coordinate']) {
  await import('@fjell/types' + subpath);
}
console.log('Packed runtime imports passed');
JS
)
[[ "$runtime" == 'Packed runtime imports passed' ]]
printf '%s\n' "$runtime"
node "$root/node_modules/typescript/bin/tsc" --target ES2022 --module NodeNext --strict --skipLibCheck false --noEmit contract.ts
node "$root/node_modules/typescript/bin/tsc" --target ES2022 --module ESNext --moduleResolution Bundler --strict --skipLibCheck false --noEmit contract.ts
npm audit --omit=dev --audit-level=info --json
