import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import test from 'node:test'

const [en, vi] = await Promise.all([
    readFile(new URL('./en.json', import.meta.url), 'utf8').then(JSON.parse),
    readFile(new URL('./vi.json', import.meta.url), 'utf8').then(JSON.parse)
])

test('English and Vietnamese social link labels have matching non-empty copy', () => {
    assert.deepEqual(Object.keys(en.contact).sort(), Object.keys(vi.contact).sort())
    for (const key of ['email', 'github', 'facebook', 'instagram', 'linkedin']) {
        assert.ok(en.contact[key].trim(), `English contact.${key} should not be empty`)
        assert.ok(vi.contact[key].trim(), `Vietnamese contact.${key} should not be empty`)
    }
})
