import type { Poem } from '../types'
import { lineCount } from '../lib/poems'

interface PoemCardProps {
  poem: Poem
  active: boolean
  onSelect: (id: string) => void
}

export function PoemCard({ poem, active, onSelect }: PoemCardProps) {
  const preview = poem.body.split('\n').find((line) => line.trim().length > 0) ?? ''

  return (
    <button
      type="button"
      className={`poem-card${active ? ' poem-card--active' : ''}`}
      onClick={() => onSelect(poem.id)}
      aria-pressed={active}
    >
      <h3 className="poem-card__title">{poem.title}</h3>
      <p className="poem-card__author">
        {poem.author}
        {poem.year ? ` · ${poem.year}` : ''}
      </p>
      <p className="poem-card__preview">{preview}</p>
      <div className="poem-card__meta">
        <span>{lineCount(poem.body)} lines</span>
        <span className="poem-card__tags">
          {poem.tags.map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </span>
      </div>
    </button>
  )
}
