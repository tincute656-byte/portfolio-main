import assert from 'node:assert/strict'
import test from 'node:test'
import {profile} from '../content/profile.ts'
import {buildVCard, escapeVCardText} from './vcard.ts'

test('vCard output uses the Vietnamese UTF-8 identity and CRLF line endings', () => {
    const vcard = buildVCard(profile)
    const lines = vcard.split('\r\n')

    assert.equal(lines.at(-1), '')
    assert.deepEqual(lines.slice(0, -1), [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'FN:Đoàn Xuân Tín',
        'N:Đoàn;Tín;Xuân;;',
        'TITLE:Software Engineer (Intern / Fresher)',
        'EMAIL;TYPE=INTERNET:tincute656@gmail.com',
        'URL:https://github.com/tincute656-byte',
        'END:VCARD'
    ])
    assert.equal(new TextDecoder().decode(new TextEncoder().encode(vcard)), vcard)
    assert.doesNotMatch(vcard.replace(/\r\n/g, ''), /[\r\n]/)
})

test('vCard text escaping protects backslashes, separators, and line breaks', () => {
    assert.equal(escapeVCardText('A\\B;C,D\r\nE\nF'), 'A\\\\B\\;C\\,D\\nE\\nF')
    const vcard = buildVCard({
        name: {vi: 'Đoàn Xuân Tín'},
        role: {en: 'Engineer, Writer; Reviewer\\Lead\nUTC'},
        email: 'tincute656@gmail.com',
        githubUrl: 'https://github.com/tincute656-byte'
    })
    assert.ok(vcard.includes('TITLE:Engineer\\, Writer\\; Reviewer\\\\Lead\\nUTC\r\n'))
})

test('vCard keeps the approved email and GitHub URL and omits all phone fields', () => {
    const vcard = buildVCard(profile)

    assert.ok(vcard.includes('EMAIL;TYPE=INTERNET:tincute656@gmail.com\r\n'))
    assert.ok(vcard.includes('URL:https://github.com/tincute656-byte\r\n'))
    assert.doesNotMatch(vcard, /^TEL(?:;|:)/im)
    assert.doesNotMatch(vcard, /phone/i)
})
