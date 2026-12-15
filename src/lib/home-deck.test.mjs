import assert from 'node:assert/strict'
import test from 'node:test'
import {getNextDeckIndex, getSwipeDirection} from './home-deck.mjs'

test('featured deck navigation wraps in both directions', () => {
    assert.equal(getNextDeckIndex(0, -1, 2), 1)
    assert.equal(getNextDeckIndex(1, 1, 2), 0)
    assert.equal(getNextDeckIndex(0, 1, 2), 1)
    assert.equal(getNextDeckIndex(4, 1, 0), 0)
})

test('swipe direction ignores short drags and recognizes both horizontal directions', () => {
    assert.equal(getSwipeDirection(100, 60), 0)
    assert.equal(getSwipeDirection(100, 52), 1)
    assert.equal(getSwipeDirection(52, 100), -1)
})
