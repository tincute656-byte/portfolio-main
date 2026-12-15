import assert from 'node:assert/strict'
import test from 'node:test'
import {getFeaturedProjects, projects} from './projects.ts'

test('featured projects are the WordSprint and personal portfolio entries', () => {
    assert.deepEqual(
        getFeaturedProjects().map((project) => project.id),
        ['wordsprint', 'personal-portfolio']
    )
})

test('project catalog includes all standardized ids and usable HTTPS source links', () => {
    assert.deepEqual(
        projects.map((project) => project.id),
        ['wordsprint', 'bmp24-processor', 'personal-portfolio']
    )
    for (const project of projects) {
        assert.ok(project.links.sourceUrl, `${project.id} should have a source repository`)
        const source = new URL(project.links.sourceUrl)
        assert.equal(source.protocol, 'https:')
        assert.ok(source.hostname)
        assert.notEqual(project.links.websiteUrl, '#')
    }
    assert.equal(projects[0].links.sourceUrl, 'https://github.com/TTNguyen2505/WordSprint')
    assert.equal(projects[1].links.sourceUrl, 'https://github.com/TTNguyen2505/bmp24-processor')
    assert.equal(projects[2].links.sourceUrl, 'https://github.com/tincute656-byte')
})
