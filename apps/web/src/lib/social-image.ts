import { getRouteManifestImage, parseRouteManifest } from '@santi020k/og'
import type { PageMetadata } from '@santi020k/og/metadata'

import rawManifest from '../../public/og/manifest.json'

const manifest = parseRouteManifest(rawManifest)

/** Adds the generated image address, whose version changes with the image so social networks fetch the new one. */
export const withSocialImage = (page: PageMetadata): PageMetadata => {
  const url = getRouteManifestImage(manifest, page.pathname)?.url

  return url && page.image ? { ...page, image: { ...page.image, url } } : page
}
