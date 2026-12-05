import type { StyleSheet } from '@emotion/sheet'

export type { StyleSheet }

export type SerializedStyles = {
  name: string
  styles: string
  next?: SerializedStyles
}

export type RegisteredCache = Record<
  string,
  SerializedStyles | string | undefined
>

export type EmotionCache = {
  inserted: Record<string, string | true | undefined>
  registered: RegisteredCache
  sheet: StyleSheet
  key: string
  compat?: true
  nonce?: string
  insert: (
    selector: string,
    serialized: SerializedStyles,
    sheet: StyleSheet,
    shouldCache: boolean
  ) => string | void
}
