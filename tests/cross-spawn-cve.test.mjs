import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// GHSA-ghv9-86vm-4v8m: cross-spawn < 7.1.0 is vulnerable. The first
// patched version in the 7.x line is 7.1.0.
// This test guards that the repository's locked cross-spawn is fixed.
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const lockfile = JSON.parse(readFileSync(join(root, 'package-lock.json'), 'utf8'))

test('locked cross-spawn is >= 7.1.0 (first patched version for GHSA-ghv9-86vm-4v8m)', () => {
  const crossSpawn = lockfile.packages['node_modules/cross-spawn']
  assert.ok(crossSpawn, 'expected a node_modules/cross-spawn entry in package-lock.json')

  const [major, minor, patch] = crossSpawn.version.split('.').map(Number)
  const patched = major > 7 || (major === 7 && (minor > 1 || (minor === 1 && patch >= 0)))
  assert.ok(patched, `expected cross-spawn >= 7.1.0, found ${crossSpawn.version}`)
})
