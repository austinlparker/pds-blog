/**
 * GENERATED CODE - DO NOT MODIFY
 */
import { type ValidationResult, BlobRef } from '@atproto/lexicon'
import { CID } from 'multiformats/cid'
import { validate as _validate } from '../../../lexicons'
import { type $Typed, is$typed as _is$typed, type OmitKey } from '../../../util'
import type * as ComAtprotoRepoStrongRef from '../../com/atproto/repo/strongRef.js'

const is$typed = _is$typed,
  validate = _validate
const id = 'site.standard.document'

export interface Main {
  $type: 'site.standard.document'
  /** combine with the publication url or the document site to construct a full url to the document */
  path?: string
  /** URI to the site or publication this document belongs to (https or at-uri) */
  site: string
  tags?: string[]
  title: string
  content?: { $type: string }
  updatedAt?: string
  coverImage?: BlobRef
  bskyPostRef?: ComAtprotoRepoStrongRef.Main
  description?: string
  publishedAt: string
  textContent?: string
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
