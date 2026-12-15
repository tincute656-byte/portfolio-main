import assert from 'node:assert/strict'
import {test} from 'node:test'
import {buildLocaleDestination, getContainerClassName, getFocusTrapTarget} from './ui-behavior.ts'

test('focus trap wraps at both ends and leaves interior tab order alone', () => {
    assert.equal(getFocusTrapTarget(-1, 4, false), 0)
    assert.equal(getFocusTrapTarget(-1, 4, true), 3)
    assert.equal(getFocusTrapTarget(0, 4, true), 3)
    assert.equal(getFocusTrapTarget(3, 4, false), 0)
    assert.equal(getFocusTrapTarget(1, 4, false), null)
    assert.equal(getFocusTrapTarget(0, 0, false), null)
})

test('locale destination keeps route, query parameters, and hash in order', () => {
    assert.equal(
        buildLocaleDestination('/projects', '?sort=recent&page=2', '#wordsprint'),
        '/projects?sort=recent&page=2#wordsprint'
    )
    assert.equal(buildLocaleDestination('/', '', ''), '/')
})

test('container helper combines the width role with local classes', () => {
    assert.equal(getContainerClassName('page', 'hero-copy'), 'container hero-copy')
    assert.equal(getContainerClassName('reading'), 'container container--reading')
})
