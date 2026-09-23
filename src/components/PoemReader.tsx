import type { Poem } from '../types'

interface PoemReaderProps {
  poem: Poem | null
}

export function PoemReader({ poem }: PoemReaderProps) {
  if (!poem) {
    return (
      <div className="reader reader--empty">
        <p>Select a poem from the vault to read it here.</p>
      </div>
    )
  }

  return (
    <article className="reader" aria-labelledby="reader-title">
      <header className="reader__header">
        <h2 id="reader-title" className="reader__title">
          {poem.title}
        </h2>
        <p className="reader__byline">
          {poem.author}
          {poem.year ? <span className="reader__year"> · {poem.year}</span> : null}
        </p>
      </header>
      <div className="reader__body">
        {poem.lines.map((line, index) =>
          line.trim() === '' ? (
            <div key={index} className="reader__stanza-break" aria-hidden="true" />
          ) : (
            <p key={index} className="reader__line">
              {line}
            </p>
          ),
        )}
      </div>
      {poem.tags.length > 0 && (
        <footer className="reader__footer">
          <ul className="reader__tags">
            {poem.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        </footer>
      )}
    </article>
  )
}
