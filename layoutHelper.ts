import type { CSSProperties } from 'vue'

/**
 * Resolve urls from frontmatter and append with the base url
 */
export function resolveAssetUrl(url: string) {
  if (url.startsWith('/'))
    return import.meta.env.BASE_URL + url.slice(1)
  return url
}

export function handleBackground(background?: string, dim = false): CSSProperties {
  if (!background || ['#', 'rgb', 'hsl'].some(prefix => background.startsWith(prefix))) {
    return {
      backgroundColor: dim
        ? `color-mix(in srgb, black 60%, ${background || 'var(--bg)'})`
        : background,
    }
  }

  const image = `url("${resolveAssetUrl(background)}")`
  return {
    color: 'white',
    backgroundImage: dim
      ? `linear-gradient(#0009, #000b), ${image}`
      : image,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    backgroundSize: 'cover',
  }
}
