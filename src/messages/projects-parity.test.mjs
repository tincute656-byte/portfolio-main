import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import test from 'node:test'

const [en, vi] = await Promise.all([
    readFile(new URL('./en.json', import.meta.url), 'utf8').then(JSON.parse),
    readFile(new URL('./vi.json', import.meta.url), 'utf8').then(JSON.parse)
])

test('English and Vietnamese Projects messages have matching keys and non-empty copy', () => {
    assert.deepEqual(Object.keys(en.projects).sort(), Object.keys(vi.projects).sort())
    for (const key of Object.keys(en.projects)) {
        assert.ok(en.projects[key].trim(), `English projects.${key} should not be empty`)
        assert.ok(vi.projects[key].trim(), `Vietnamese projects.${key} should not be empty`)
    }
})
