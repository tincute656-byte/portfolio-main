import assert from 'node:assert/strict'
import test from 'node:test'
import {roadmap} from './roadmap.ts'

const expectedPeriods = ['2026–2027', '2027–2028', '2028–2030', '2030–2032', '2032–2033']

test('the career roadmap contains five complete milestones in chronological order', () => {
    assert.equal(roadmap.length, 5)
    assert.deepEqual(
        roadmap.map(({period}) => period.en.match(/20\d{2}–20\d{2}/)?.[0]),
        expectedPeriods
    )
    assert.deepEqual(
        roadmap.map(({id}) => id),
        ['01', '02', '03', '04', '05']
    )

    for (const milestone of roadmap) {
        assert.ok(milestone.number, `${milestone.id} should have a visible sequence number`)
        assert.ok(milestone.period.en.trim(), `${milestone.id} should have an English period`)
        assert.ok(milestone.period.vi.trim(), `${milestone.id} should have a Vietnamese period`)
        assert.ok(milestone.focus?.en.trim(), `${milestone.id} should describe its English focus`)
        assert.ok(milestone.focus?.vi.trim(), `${milestone.id} should describe its Vietnamese focus`)
        assert.ok(milestone.tags?.length, `${milestone.id} should include focus tags`)
    }
})
