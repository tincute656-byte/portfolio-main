import assert from 'node:assert/strict'
import test from 'node:test'
import {createPageMetadata, createRobots, createSitemap, getSiteUrl} from './site-metadata.mjs'

test('site URL uses a safe local fallback and accepts only HTTP origins', () => {
    assert.equal(getSiteUrl().toString(), 'http://localhost:3000/')
    assert.equal(getSiteUrl('https://portfolio.example/path?query=yes').toString(), 'https://portfolio.example/')
    assert.equal(getSiteUrl('javascript:alert(1)').toString(), 'http://localhost:3000/')
    assert.equal(getSiteUrl('not a URL').toString(), 'http://localhost:3000/')
})

test('localized metadata includes canonical, language alternates, and Open Graph fields', () => {
    const metadata = createPageMetadata({
        locale: 'vi',
        path: '/contact',
        title: 'Liên hệ',
        description: 'Thông tin liên hệ và hồ sơ mạng xã hội.',
        name: 'Đoàn Xuân Tín',
        siteUrl: 'https://portfolio.example'
    })

    assert.equal(metadata.alternates.canonical, 'https://portfolio.example/vi/contact')
    assert.deepEqual(metadata.alternates.languages, {
        en: 'https://portfolio.example/en/contact',
        vi: 'https://portfolio.example/vi/contact',
        'x-default': 'https://portfolio.example/en/contact'
    })
    assert.match(metadata.title, /Đoàn Xuân Tín/u)
    assert.match(metadata.description, /Đoàn Xuân Tín/u)
    assert.equal(metadata.openGraph.type, 'website')
    assert.equal(metadata.openGraph.url, 'https://portfolio.example/vi/contact')
    assert.equal(metadata.openGraph.locale, 'vi_VN')
    assert.equal(metadata.openGraph.alternateLocale, 'en_US')
})

test('sitemap lists all eight localized routes with language alternates and a stable lastModified', () => {
    const sitemap = createSitemap('https://portfolio.example')

    assert.equal(sitemap.length, 8)
    assert.deepEqual(
        sitemap.map(({url}) => new URL(url).pathname),
        ['/en', '/en/projects', '/en/about', '/en/contact', '/vi', '/vi/projects', '/vi/about', '/vi/contact']
    )
    for (const entry of sitemap) {
        assert.ok(entry.lastModified instanceof Date)
        assert.equal(entry.alternates.languages['x-default'], entry.alternates.languages.en)
        assert.equal(new URL(entry.alternates.languages.vi).pathname, new URL(entry.url).pathname.replace('/en', '/vi'))
    }
})

test('robots allows public pages and points to the current sitemap', () => {
    assert.deepEqual(createRobots('https://portfolio.example'), {
        rules: {userAgent: '*', allow: '/'},
        sitemap: 'https://portfolio.example/sitemap.xml'
    })
})
