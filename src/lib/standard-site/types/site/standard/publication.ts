/**
 * GENERATED CODE - DO NOT MODIFY
 */
import { type ValidationResult, BlobRef } from '@atproto/lexicon'
import { CID } from 'multiformats/cid'
import { validate as _validate } from '../../../lexicons'
import { type $Typed, is$typed as _is$typed, type OmitKey } from '../../../util'
import type * as SiteStandardThemeBasic from './theme/basic.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'site.standard.publication'

export interface Main {
  $type: 'site.standard.publication'
  url: string
  icon?: BlobRef
  name: string
  basicTheme?: SiteStandardThemeBasic.Main
  description?: string
  preferences?: Preferences
  [k: string]: unknown
}

const hashMain = 'main'

export function isMain<V>(v: V) {
  return is$typed(v, id, hashMain)
}

export function validateMain<V>(v: V) {
  return validate<Main & V>(v, id, hashMain, true)
}

export {
  type Main as Record,
  isMain as isRecord,
  validateMain as validateRecord,
}

export interface Preferences {
  $type?: 'site.standard.publication#preferences'
  showInDiscover: boolean
}

const hashPreferences = 'preferences'

export function isPreferences<V>(v: V) {
  return is$typed(v, id, hashPreferences)
}

export function validatePreferences<V>(v: V) {
  return validate<Preferences & V>(v, id, hashPreferences)
}
