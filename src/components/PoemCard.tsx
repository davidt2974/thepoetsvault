import type { Poem } from '../types'

interface PoemCardProps {
  poem: Poem
  active: boolean
  onSelect: (poem: Poem) => void
}

export function PoemCard({ poem, active, onSelect }: PoemCardProps) {
  const preview = poem.lines.find((line) => line.trim()) ?? ''
  return (
    <button
      type="button"
      className={`poem-card${active ? ' poem-card--active' : ''}`}
      onClick={() => onSelect(poem)}
      aria-pressed={active}
    >
      <h3 className="poem-card__title">{poem.title}</h3>
      <p className="poem-card__author">
        {poem.author}
        {poem.year ? <span className="poem-card__year"> · {poem.year}</span> : null}
      </p>
      <p className="poem-card__preview">{preview}</p>
      <ul className="poem-card__tags">
        {poem.tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
    </button>
  )
}
