import { useLayoutEffect } from 'react'
import { buildJsonLd, getAbsoluteUrl, getSocialImageUrl, siteConfig } from '../config/siteConfig'

const JSON_LD_ID = 'site-json-ld'
const CANONICAL_ID = 'site-canonical'
const OG_URL_ID = 'meta-og-url'
const OG_IMAGE_ID = 'meta-og-image'
const TWITTER_IMAGE_ID = 'meta-twitter-image'

function upsertMeta(attr, key, content, id) {
  if (!content) return
  let el = id ? document.getElementById(id) : document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    if (id) el.id = id
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href, id) {
  if (!href) return
  let el = id ? document.getElementById(id) : document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (id) el.id = id
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function removeById(id) {
  document.getElementById(id)?.remove()
}

/**
 * Injects URL-dependent metadata and JSON-LD without changing visible layout.
 * Static title/description/Open Graph basics live in index.html for first paint.
 */
function SeoHead() {
  useLayoutEffect(() => {
    document.title = siteConfig.title

    const canonical = getAbsoluteUrl('/')
    if (canonical) {
      upsertLink('canonical', canonical, CANONICAL_ID)
      upsertMeta('property', 'og:url', canonical, OG_URL_ID)
    } else {
      removeById(CANONICAL_ID)
      removeById(OG_URL_ID)
    }

    const socialImage = getSocialImageUrl()
    if (socialImage) {
      upsertMeta('property', 'og:image', socialImage, OG_IMAGE_ID)
      upsertMeta('property', 'og:image:width', String(siteConfig.socialImageWidth))
      upsertMeta('property', 'og:image:height', String(siteConfig.socialImageHeight))
      upsertMeta('property', 'og:image:alt', siteConfig.socialImageAlt)
      upsertMeta('name', 'twitter:image', socialImage, TWITTER_IMAGE_ID)
    } else {
      removeById(OG_IMAGE_ID)
      removeById(TWITTER_IMAGE_ID)
    }

    let script = document.getElementById(JSON_LD_ID)
    if (!script) {
      script = document.createElement('script')
      script.id = JSON_LD_ID
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(buildJsonLd())
  }, [])

  return null
}

export default SeoHead
