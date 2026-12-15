import assert from 'node:assert/strict'
import test from 'node:test'
import {profile} from './profile.ts'

test('profile uses the requested bilingual full names and current contact links', () => {
    assert.deepEqual(profile.name, {en: 'Doan Xuan Tin', vi: 'Đoàn Xuân Tín'})
    assert.deepEqual(profile.nativeName, {en: 'Đoàn Xuân Tín', vi: 'Doan Xuan Tin'})
    assert.equal(profile.email, 'tincute656@gmail.com')
    assert.equal(profile.githubUrl, 'https://github.com/tincute656-byte')
    assert.equal(profile.facebookUrl, 'https://www.facebook.com/share/1HWtV9WBpg/?mibextid=wwXIfr')
    assert.equal(
        profile.instagramUrl,
        'https://www.instagram.com/_xuantinnn?lqvp=MTlhbWdmOGMxOGNzaA%3D%3D&utm_source=qr'
    )
})
