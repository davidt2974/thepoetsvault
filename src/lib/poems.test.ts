import { describe, expect, it } from 'vitest'
import type { Poem, PoemDraft } from '../types'
import {
  allTags,
  createPoem,
  filterPoems,
  parseTags,
  slugify,
  uniqueSlug,
  validateDraft,
} from './poems'

const samplePoems: Poem[] = [
  {
    id: 'a',
    title: 'Morning Light',
    author: 'Ada Verse',
    tags: ['nature', 'dawn'],
    lines: ['Line one'],
  },
  {
    id: 'b',
    title: 'City Nights',
    author: 'Ben Rhyme',
    tags: ['urban', 'night'],
    lines: ['Line one'],
  },
]

describe('slugify', () => {
  it('lowercases and hyphenates', () => {
    expect(slugify('The Road Not Taken')).toBe('the-road-not-taken')
  })

  it('strips apostrophes and punctuation', () => {
    expect(slugify("Hope's Bright Feathers!")).toBe('hopes-bright-feathers')
  })

  it('trims leading and trailing separators', () => {
    expect(slugify('  --Hello--  ')).toBe('hello')
  })
})

describe('uniqueSlug', () => {
  it('returns the base slug when unused', () => {
    expect(uniqueSlug('poem', new Set())).toBe('poem')
  })

  it('appends a counter on collision', () => {
    expect(uniqueSlug('poem', new Set(['poem', 'poem-2']))).toBe('poem-3')
  })

  it('falls back to "poem" for an empty base', () => {
    expect(uniqueSlug('', new Set())).toBe('poem')
  })
})

describe('filterPoems', () => {
  it('returns all poems for an empty query', () => {
    expect(filterPoems(samplePoems, '  ')).toHaveLength(2)
  })

  it('matches on title, author, and tags', () => {
    expect(filterPoems(samplePoems, 'ada')).toEqual([samplePoems[0]])
    expect(filterPoems(samplePoems, 'urban')).toEqual([samplePoems[1]])
    expect(filterPoems(samplePoems, 'night')).toEqual([samplePoems[1]])
  })

  it('returns an empty array when nothing matches', () => {
    expect(filterPoems(samplePoems, 'zzz')).toEqual([])
  })
})

describe('allTags', () => {
  it('returns a sorted, de-duplicated tag list', () => {
    expect(allTags(samplePoems)).toEqual(['dawn', 'nature', 'night', 'urban'])
  })
})

describe('parseTags', () => {
  it('splits, trims, and drops empties', () => {
    expect(parseTags(' love, , nature ,dawn ')).toEqual(['love', 'nature', 'dawn'])
  })
})

describe('validateDraft', () => {
  const base: PoemDraft = {
    title: 'A Title',
    author: 'An Author',
    tags: [],
    lines: ['A line'],
  }

  it('accepts a valid draft', () => {
    expect(validateDraft(base).valid).toBe(true)
  })

  it('flags missing required fields', () => {
    const result = validateDraft({ ...base, title: '  ', author: '', lines: ['  '] })
    expect(result.valid).toBe(false)
    expect(result.errors.title).toBeDefined()
    expect(result.errors.author).toBeDefined()
    expect(result.errors.lines).toBeDefined()
  })

  it('rejects an out-of-range year', () => {
    const result = validateDraft({ ...base, year: 9999 })
    expect(result.valid).toBe(false)
    expect(result.errors.year).toBeDefined()
  })
})

describe('createPoem', () => {
  it('builds a poem with a slug id and trimmed fields', () => {
    const draft: PoemDraft = {
      title: '  Morning Light  ',
      author: '  Ada Verse  ',
      tags: ['nature', ''],
      lines: ['Verse'],
    }
    const poem = createPoem(draft, samplePoems)
    expect(poem.id).toBe('morning-light')
    expect(poem.title).toBe('Morning Light')
    expect(poem.author).toBe('Ada Verse')
    expect(poem.tags).toEqual(['nature'])
  })

  it('assigns a unique id when the slug already exists', () => {
    const existing: Poem[] = [
      { id: 'morning-light', title: 'Morning Light', author: 'X', tags: [], lines: ['a'] },
    ]
    const draft: PoemDraft = {
      title: 'Morning Light',
      author: 'Ada Verse',
      tags: [],
      lines: ['Verse'],
    }
    expect(createPoem(draft, existing).id).toBe('morning-light-2')
  })
})
