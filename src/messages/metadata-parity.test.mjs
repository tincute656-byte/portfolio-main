import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import test from 'node:test'

const [en, vi] = await Promise.all([
    readFile(new URL('./en.json', import.meta.url), 'utf8').then(JSON.parse),
    readFile(new URL('./vi.json', import.meta.url), 'utf8').then(JSON.parse)
])

test('metadata copy has matching localized keys and complete page descriptions', () => {
    assert.deepEqual(Object.keys(en.metadata).sort(), Object.keys(vi.metadata).sort())
    assert.deepEqual(Object.keys(en.metadata.pages).sort(), Object.keys(vi.metadata.pages).sort())

    for (const locale of [en, vi]) {
        assert.ok(locale.metadata.title.trim())
        assert.ok(locale.metadata.description.trim())
        for (const [page, values] of Object.entries(locale.metadata.pages)) {
            assert.ok(values.title.trim(), `${page} should have a localized title`)
            assert.ok(values.description.trim(), `${page} should have a localized description`)
        }
    }
})
