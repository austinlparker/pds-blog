/**
 * GENERATED CODE - DO NOT MODIFY
 */
import {
  type LexiconDoc,
  Lexicons,
  ValidationError,
  type ValidationResult,
} from '@atproto/lexicon'
import { type $Typed, is$typed, maybe$typed } from './util.js'

export const schemaDict = {
  SiteStandardDocument: {
    lexicon: 1,
    id: 'site.standard.document',
    defs: {
      main: {
        type: 'record',
        key: 'tid',
        record: {
          type: 'object',
          required: ['site', 'title', 'publishedAt'],
          properties: {
            path: {
              type: 'string',
              description:
                'combine with the publication url or the document site to construct a full url to the document',
            },
            site: {
              type: 'string',
              format: 'uri',
              description:
                'URI to the site or publication this document belongs to (https or at-uri)',
            },
            tags: {
              type: 'array',
              items: {
                type: 'string',
                maxLength: 100,
                maxGraphemes: 50,
              },
            },
            title: {
              type: 'string',
              maxLength: 1280,
              maxGraphemes: 128,
            },
            content: {
              type: 'union',
              refs: [],
              closed: false,
            },
            updatedAt: {
              type: 'string',
              format: 'datetime',
            },
            coverImage: {
              type: 'blob',
              accept: ['image/*'],
              maxSize: 1000000,
            },
            bskyPostRef: {
              type: 'ref',
              ref: 'lex:com.atproto.repo.strongRef',
            },
            description: {
              type: 'string',
              maxLength: 3000,
              maxGraphemes: 300,
            },
            publishedAt: {
              type: 'string',
              format: 'datetime',
            },
            textContent: {
              type: 'string',
            },
          },
        },
      },
    },
  },
  SiteStandardGraphSubscription: {
    lexicon: 1,
    id: 'site.standard.graph.subscription',
    defs: {
      main: {
        type: 'record',
        key: 'tid',
        description: 'Record declaring a subscription to a publication',
        record: {
          type: 'object',
          required: ['publication'],
          properties: {
            publication: {
              type: 'string',
              format: 'at-uri',
            },
          },
        },
      },
    },
  },
  SiteStandardPublication: {
    lexicon: 1,
    id: 'site.standard.publication',
    defs: {
      main: {
        type: 'record',
        key: 'tid',
        record: {
          type: 'object',
          required: ['url', 'name'],
          properties: {
            url: {
              type: 'string',
              format: 'uri',
            },
            icon: {
              type: 'blob',
              accept: ['image/*'],
              maxSize: 1000000,
            },
            name: {
              type: 'string',
              maxLength: 1280,
              maxGraphemes: 128,
            },
            basicTheme: {
              type: 'ref',
              ref: 'lex:site.standard.theme.basic',
            },
            description: {
              type: 'string',
              maxLength: 3000,
              maxGraphemes: 300,
            },
            preferences: {
              type: 'ref',
              ref: 'lex:site.standard.publication#preferences',
            },
          },
        },
      },
      preferences: {
        type: 'object',
        properties: {
          showInDiscover: {
            type: 'boolean',
            default: true,
          },
        },
      },
    },
  },
  SiteStandardThemeBasic: {
    lexicon: 1,
    id: 'site.standard.theme.basic',
    defs: {
      main: {
        type: 'object',
        required: ['background', 'foreground', 'accent', 'accentForeground'],
        properties: {
          accent: {
            type: 'union',
            refs: ['lex:site.standard.theme.color#rgb'],
          },
          background: {
            type: 'union',
            refs: ['lex:site.standard.theme.color#rgb'],
          },
          foreground: {
            type: 'union',
            refs: ['lex:site.standard.theme.color#rgb'],
          },
          accentForeground: {
            type: 'union',
            refs: ['lex:site.standard.theme.color#rgb'],
          },
        },
      },
    },
  },
  SiteStandardThemeColor: {
    lexicon: 1,
    id: 'site.standard.theme.color',
    defs: {
      rgb: {
        type: 'object',
        required: ['r', 'g', 'b'],
        properties: {
          r: {
            type: 'integer',
            minimum: 0,
            maximum: 255,
          },
          g: {
            type: 'integer',
            minimum: 0,
            maximum: 255,
          },
          b: {
            type: 'integer',
            minimum: 0,
            maximum: 255,
          },
        },
      },
      rgba: {
        type: 'object',
        required: ['r', 'g', 'b', 'a'],
        properties: {
          r: {
            type: 'integer',
            minimum: 0,
            maximum: 255,
          },
          g: {
            type: 'integer',
            minimum: 0,
            maximum: 255,
          },
          b: {
            type: 'integer',
            minimum: 0,
            maximum: 255,
          },
          a: {
            type: 'integer',
            minimum: 0,
            maximum: 100,
          },
        },
      },
    },
  },
} as const satisfies Record<string, LexiconDoc>
export const schemas = Object.values(schemaDict) satisfies LexiconDoc[]
export const lexicons: Lexicons = new Lexicons(schemas)

export function validate<T extends { $type: string }>(
  v: unknown,
  id: string,
  hash: string,
  requiredType: true,
): ValidationResult<T>
export function validate<T extends { $type?: string }>(
  v: unknown,
  id: string,
  hash: string,
  requiredType?: false,
): ValidationResult<T>
export function validate(
  v: unknown,
  id: string,
  hash: string,
  requiredType?: boolean,
): ValidationResult {
  return (requiredType ? is$typed : maybe$typed)(v, id, hash)
    ? lexicons.validate(`${id}#${hash}`, v)
    : {
        success: false,
        error: new ValidationError(
          `Must be an object with "${hash === 'main' ? id : `${id}#${hash}`}" $type property`,
        ),
      }
}

export const ids = {
  SiteStandardDocument: 'site.standard.document',
  SiteStandardGraphSubscription: 'site.standard.graph.subscription',
  SiteStandardPublication: 'site.standard.publication',
  SiteStandardThemeBasic: 'site.standard.theme.basic',
  SiteStandardThemeColor: 'site.standard.theme.color',
} as const
