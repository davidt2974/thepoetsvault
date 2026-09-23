export interface Poem {
  id: string
  title: string
  author: string
  year?: number
  tags: string[]
  lines: string[]
}

export type PoemDraft = Omit<Poem, 'id'>
