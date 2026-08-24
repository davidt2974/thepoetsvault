import type { Poem } from '../types'
import { lineCount, wordCount } from '../lib/poems'

interface PoemReaderProps {
  poem: Poem | null
}

export function PoemReader({ poem }: PoemReaderProps) {
  if (!poem) {
    return (
      <section className="reader reader--empty" aria-live="polite">
        <p>Select a poem from the vault to begin reading.</p>
      </section>
    )
  }

  return (
    <section className="reader" aria-live="polite">
      <header className="reader__header">
        <h2 className="reader__title">{poem.title}</h2>
        <p className="reader__author">
          by {poem.author}
          {poem.year ? ` (${poem.year})` : ''}
        </p>
      </header>
      <div className="reader__body">
        {poem.body.split('\n').map((line, index) => (
          <p key={index} className={line.trim() ? 'verse' : 'verse verse--break'}>
            {line || '\u00a0'}
          </p>
        ))}
      </div>
      <footer className="reader__footer">
        <span>{lineCount(poem.body)} lines</span>
        <span>{wordCount(poem.body)} words</span>
        {poem.tags.map((tag) => (
          <span key={tag} className="tag">
            #{tag}
          </span>
        ))}
      </footer>
    </section>
  )
}
