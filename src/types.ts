export interface Poem {
  id: string
  title: string
  author: string
  year?: number
  tags: string[]
  body: string
}

export type NewPoemInput = {
  title: string
  author: string
  body: string
  tags?: string
  year?: string
}
