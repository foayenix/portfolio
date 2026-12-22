import { exhibits } from '@/data/exhibits'
import type { MetadataRoute } from 'next'
import { SITE } from '@/data/site'
import { PROJECTS } from '@/data/projects'

// Prerendered, so the static export (deploy/README.md) can write it to a file.
export const dynamic = 'force-static'

// Every page the site has: the three fixed ones, then one per build.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, priority: 1 },
    { url: SITE.url + "/notes", priority: 0.8 },
    ...exhibits.map(e => ({url: SITE.url + "/gallery/" + e.slug, priority: 0.7})), 
    { url: `${SITE.url}/work`, priority: 0.8 },
    { url: `${SITE.url}/profile`, priority: 0.8 },
    { url: `${SITE.url}/ledger`, priority: 0.5 },
    ...PROJECTS.map((p) => ({
      url: `${SITE.url}/work/${p.slug}`,
      priority: p.flagship ? 0.7 : 0.5,
    })),
  ]
}
