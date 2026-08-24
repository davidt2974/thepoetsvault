import type { NewPoemInput, Poem } from '../types'

/** Convert a title into a URL/id-friendly slug. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

/** Count the words in a poem body, ignoring blank lines. */
export function wordCount(body: string): number {
  const matches = body.trim().match(/\S+/g)
  return matches ? matches.length : 0
}

/** Number of non-empty lines in a poem body. */
export function lineCount(body: string): number {
  return body
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0).length
}

/**
 * Filter poems by a free-text query. Matches against title, author, and tags
 * case-insensitively. An empty query returns every poem.
 */
export function filterPoems(poems: Poem[], query: string): Poem[] {
  const q = query.trim().toLowerCase()
  if (!q) return poems
  return poems.filter((poem) => {
    const haystack = [poem.title, poem.author, ...poem.tags]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
}

/**
 * Build a validated Poem from raw form input.
 * Throws when required fields are missing so callers can surface the message.
 */
export function createPoem(input: NewPoemInput, existingIds: string[] = []): Poem {
  const title = input.title.trim()
  const author = input.author.trim()
  const body = input.body.replace(/\r\n/g, '\n').trimEnd()

  if (!title) throw new Error('A poem needs a title.')
  if (!author) throw new Error('A poem needs an author.')
  if (!body.trim()) throw new Error('A poem needs at least one line.')

  const baseId = slugify(title) || 'untitled'
  let id = baseId
  let suffix = 2
  while (existingIds.includes(id)) {
    id = `${baseId}-${suffix}`
    suffix += 1
  }

  const tags = (input.tags ?? '')
    .split(',')
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean)

  const parsedYear = input.year ? Number.parseInt(input.year, 10) : undefined
  const year = parsedYear && Number.isFinite(parsedYear) ? parsedYear : undefined

  return { id, title, author, year, tags, body }
}
