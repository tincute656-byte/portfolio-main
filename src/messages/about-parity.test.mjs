import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import test from 'node:test'

const [en, vi] = await Promise.all([
    readFile(new URL('./en.json', import.meta.url), 'utf8').then(JSON.parse),
    readFile(new URL('./vi.json', import.meta.url), 'utf8').then(JSON.parse)
])

test('About and roadmap messages have matching keys and localized copy', () => {
    for (const namespace of ['about', 'roadmap']) {
        assert.deepEqual(Object.keys(en[namespace]).sort(), Object.keys(vi[namespace]).sort())
        for (const key of Object.keys(en[namespace])) {
            if (typeof en[namespace][key] === 'string') {
                assert.ok(en[namespace][key].trim(), `English ${namespace}.${key} should not be empty`)
                assert.ok(vi[namespace][key].trim(), `Vietnamese ${namespace}.${key} should not be empty`)
                continue
            }
            assert.deepEqual(Object.keys(en[namespace][key]).sort(), Object.keys(vi[namespace][key]).sort())
            for (const nestedKey of Object.keys(en[namespace][key])) {
                assert.ok(en[namespace][key][nestedKey].trim(), `English ${namespace}.${key}.${nestedKey}`)
                assert.ok(vi[namespace][key][nestedKey].trim(), `Vietnamese ${namespace}.${key}.${nestedKey}`)
            }
        }
    }
})

test('About attribution uses the current bilingual identity', async () => {
    const aboutComponents = new URL('../components/sections/about/', import.meta.url)
    const componentNames = [
        'AboutIntroduction.tsx',
        'HowIWorkSection.tsx',
        'CareerOrientationSection.tsx',
        'AboutClosingCTA.tsx'
    ]
    const [roadmap, enMessages, viMessages, ...components] = await Promise.all([
        readFile(new URL('../content/roadmap.ts', import.meta.url), 'utf8'),
        readFile(new URL('./en.json', import.meta.url), 'utf8'),
        readFile(new URL('./vi.json', import.meta.url), 'utf8'),
        ...componentNames.map((name) => readFile(new URL(name, aboutComponents), 'utf8'))
    ])
    assert.match(enMessages, /By Doan Xuan Tin \(Đoàn Xuân Tín\)/u)
    assert.match(viMessages, /Bởi Đoàn Xuân Tín \(Doan Xuan Tin\)/u)
    assert.ok(roadmap.includes('Computer science fundamentals'))
    assert.ok(components.every((component) => component.length > 0))
})
