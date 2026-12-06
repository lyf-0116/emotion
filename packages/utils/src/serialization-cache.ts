import type { SerializedStyles } from './types'

type SerializationCacheEntry = {
  key: unknown
  serialized: SerializedStyles
}

export type SerializedStylesCache = {
  get(key: unknown, serialize: () => SerializedStyles): SerializedStyles
}

function isShallowEqual(previous: unknown, next: unknown): boolean {
  if (Object.is(previous, next)) {
    return true
  }

  if (Array.isArray(previous) || Array.isArray(next)) {
    return (
      Array.isArray(previous) &&
      Array.isArray(next) &&
      previous.length === next.length &&
      previous.every((value, index) => isShallowEqual(value, next[index]))
    )
  }

  if (
    previous !== null &&
    next !== null &&
    typeof previous === 'object' &&
    typeof next === 'object'
  ) {
    const previousKeys = Object.keys(previous as Record<string, unknown>)
    const nextKeys = Object.keys(next as Record<string, unknown>)

    return (
      previousKeys.length === nextKeys.length &&
      previousKeys.every(key =>
        Object.is(
          (previous as Record<string, unknown>)[key],
          (next as Record<string, unknown>)[key]
        )
      )
    )
  }

  return false
}

export function createSerializedStylesCache(): SerializedStylesCache {
  let entry: SerializationCacheEntry | undefined

  return {
    get(key, serialize) {
      if (entry !== undefined && isShallowEqual(entry.key, key)) {
        return entry.serialized
      }

      const serialized = serialize()
      entry = { key, serialized }
      return serialized
    }
  }
}
