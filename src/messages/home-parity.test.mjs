import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import test from 'node:test'

const [en, vi] = await Promise.all([
    readFile(new URL('./en.json', import.meta.url), 'utf8').then(JSON.parse),
    readFile(new URL('./vi.json', import.meta.url), 'utf8').then(JSON.parse)
])

test('English and Vietnamese Home messages have matching keys and non-empty copy', () => {
    assert.deepEqual(Object.keys(en.home).sort(), Object.keys(vi.home).sort())
    for (const key of Object.keys(en.home)) {
        assert.ok(en.home[key].trim(), `English home.${key} should not be empty`)
        assert.ok(vi.home[key].trim(), `Vietnamese home.${key} should not be empty`)
    }
})
