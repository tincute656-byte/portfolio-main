import assert from 'node:assert/strict'
import test from 'node:test'
import {getProjectLinks, resolveProjectHash} from './project-navigation.mjs'

const projectIds = ['wordsprint', 'bmp24-processor', 'personal-portfolio']

test('project hash resolves valid ids and falls back for an empty, unknown, or malformed hash', () => {
    assert.equal(resolveProjectHash('#bmp24-processor', projectIds), 'bmp24-processor')
    assert.equal(resolveProjectHash('personal-portfolio', projectIds), 'personal-portfolio')
    assert.equal(resolveProjectHash('', projectIds), 'wordsprint')
    assert.equal(resolveProjectHash('#nonexistent', projectIds), 'wordsprint')
    assert.equal(resolveProjectHash('#%E0%A4%A', projectIds), 'wordsprint')
    assert.equal(resolveProjectHash('#wordsprint', []), null)
})

test('project action links keep valid URLs and omit empty or placeholder values', () => {
    assert.deepEqual(
        getProjectLinks({sourceUrl: 'https://github.com/TTNguyen2505/WordSprint', websiteUrl: null}, 'en'),
        {sourceUrl: 'https://github.com/TTNguyen2505/WordSprint', websiteUrl: null}
    )
    assert.deepEqual(getProjectLinks({sourceUrl: 'javascript:alert(1)', websiteUrl: '#'}, 'vi'), {
        sourceUrl: null,
        websiteUrl: null
    })
    assert.deepEqual(getProjectLinks({sourceUrl: '', websiteUrl: '/en'}, 'vi'), {sourceUrl: null, websiteUrl: '/vi'})
    assert.deepEqual(
        getProjectLinks({sourceUrl: 'https://user:secret@example.com', websiteUrl: '//invalid.test'}, 'en'),
        {sourceUrl: null, websiteUrl: null}
    )
})
