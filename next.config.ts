import type {NextConfig} from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const nextConfig: NextConfig = {
    allowedDevOrigins: ['127.0.0.1'],
    cacheComponents: true,
    partialPrefetching: true,
    reactCompiler: true,
    async redirects() {
        return [
            {source: '/projects', destination: '/en/projects', permanent: false},
            {source: '/about', destination: '/en/about', permanent: false},
            {source: '/contact', destination: '/en/contact', permanent: false}
        ]
    },
    turbopack: {
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                as: '*.css'
            }
        }
    }
}

export default withNextIntl(nextConfig)
