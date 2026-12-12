import assert from 'node:assert/strict'
import {test} from 'node:test'
import {cn} from './utils.ts'

test('combines conditional and nested class values', () => {
    assert.equal(cn('block', ['font-bold', false], {hidden: false, 'text-sm': true}), 'block font-bold text-sm')
})

test('resolves conflicting Tailwind classes without removing distinct variants', () => {
    assert.equal(cn('p-2 hover:p-2', 'p-4', 'hover:p-4', 'focus:p-1'), 'p-4 hover:p-4 focus:p-1')
})
