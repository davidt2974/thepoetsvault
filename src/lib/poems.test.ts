import { describe, expect, it } from 'vitest'
import { createPoem, filterPoems, lineCount, slugify, wordCount } from './poems'
import type { Poem } from '../types'

const samplePoems: Poem[] = [
  { id: 'a', title: 'Invictus', author: 'Henley', tags: ['courage'], body: 'line one\nline two' },
  { id: 'b', title: 'The Road', author: 'Frost', tags: ['nature', 'choice'], body: 'two roads' },
]

describe('slugify', () => {
  it('lowercases and hyphenates', () => {
    expect(slugify('The Road Not Taken')).toBe('the-road-not-taken')
  })

  it('strips accents and punctuation', () => {
    expect(slugify('Ózymandias!!')).toBe('ozymandias')
  })
})

describe('wordCount / lineCount', () => {
  it('counts words ignoring extra whitespace', () => {
    expect(wordCount('  hello   there  world ')).toBe(3)
  })

  it('counts only non-empty lines', () => {
    expect(lineCount('one\n\n  \ntwo\n')).toBe(2)
  })
})

describe('filterPoems', () => {
  it('returns all poems for an empty query', () => {
    expect(filterPoems(samplePoems, '   ')).toHaveLength(2)
  })

  it('matches title, author, and tags case-insensitively', () => {
    expect(filterPoems(samplePoems, 'frost').map((p) => p.id)).toEqual(['b'])
    expect(filterPoems(samplePoems, 'COURAGE').map((p) => p.id)).toEqual(['a'])
    expect(filterPoems(samplePoems, 'invic').map((p) => p.id)).toEqual(['a'])
  })
})

describe('createPoem', () => {
  it('builds a poem with a slug id and parsed tags', () => {
    const poem = createPoem({
      title: 'Morning Light',
      author: 'A. Poet',
      body: 'first line\nsecond line',
      tags: 'Dawn, hope ,',
      year: '2024',
    })
    expect(poem.id).toBe('morning-light')
    expect(poem.tags).toEqual(['dawn', 'hope'])
    expect(poem.year).toBe(2024)
  })

  it('de-duplicates ids against existing poems', () => {
    const poem = createPoem({ title: 'Invictus', author: 'X', body: 'a' }, ['invictus'])
    expect(poem.id).toBe('invictus-2')
  })

  it('rejects missing required fields', () => {
    expect(() => createPoem({ title: '', author: 'X', body: 'a' })).toThrow(/title/)
    expect(() => createPoem({ title: 'T', author: '', body: 'a' })).toThrow(/author/)
    expect(() => createPoem({ title: 'T', author: 'X', body: '   ' })).toThrow(/line/)
  })
})
