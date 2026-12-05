export function generateStyleTag(
  cssKey /*: string */,
  ids /*: string */,
  styles /*: string */,
  nonceString /*: string */
) {
  return `<style data-emotion="${cssKey} ${ids}"${nonceString}>${styles}</style>`
}

export function isGlobalStyle(cache /*: EmotionCache */, id /*: string */) {
  const registered = cache.registered[`${cache.key}-${id}`]
  if (registered === undefined) {
    return true
  }
  const styles = typeof registered === 'string' ? registered : registered.styles
  return styles.startsWith('@keyframes ')
}
