import type { Poem, PoemDraft } from '../types'

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/['\u2019]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Ensures a slug is unique against an existing set by appending -2, -3, ... as needed.
export function uniqueSlug(base: string, existing: Set<string>): string {
  const slug = base || 'poem'
  if (!existing.has(slug)) return slug
  let n = 2
  while (existing.has(`${slug}-${n}`)) n += 1
  return `${slug}-${n}`
}

export function filterPoems(poems: Poem[], query: string): Poem[] {
  const q = query.trim().toLowerCase()
  if (!q) return poems
  return poems.filter((poem) => {
    const haystack = [poem.title, poem.author, ...poem.tags].join(' ').toLowerCase()
    return haystack.includes(q)
  })
}

export function allTags(poems: Poem[]): string[] {
  const tags = new Set<string>()
  for (const poem of poems) {
    for (const tag of poem.tags) tags.add(tag)
  }
  return [...tags].toSorted((a, b) => a.localeCompare(b))
}

export interface ValidationResult {
  valid: boolean
  errors: Record<string, string>
}

export function validateDraft(draft: PoemDraft): ValidationResult {
  const errors: Record<string, string> = {}
  if (!draft.title.trim()) errors.title = 'Title is required.'
  if (!draft.author.trim()) errors.author = 'Author is required.'
  if (draft.lines.filter((line) => line.trim()).length === 0) {
    errors.lines = 'Add at least one line of verse.'
  }
  if (draft.year !== undefined) {
    const currentYear = new Date().getFullYear()
    if (!Number.isInteger(draft.year) || draft.year < 0 || draft.year > currentYear) {
      errors.year = `Year must be a whole number between 0 and ${currentYear}.`
    }
  }
  return { valid: Object.keys(errors).length === 0, errors }
}

// Builds a fully-formed Poem from a draft, assigning a unique id derived from the title.
export function createPoem(draft: PoemDraft, existing: Poem[]): Poem {
  const existingIds = new Set(existing.map((poem) => poem.id))
  const id = uniqueSlug(slugify(draft.title), existingIds)
  return {
    id,
    title: draft.title.trim(),
    author: draft.author.trim(),
    year: draft.year,
    tags: draft.tags.map((tag) => tag.trim()).filter(Boolean),
    lines: draft.lines,
  }
}

export function parseTags(input: string): string[] {
  return input
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
}
