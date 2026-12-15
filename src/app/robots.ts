import type {MetadataRoute} from 'next'
import {createRobots} from '@/lib/site-metadata.mjs'

export default function robots(): MetadataRoute.Robots {
    return createRobots()
}
