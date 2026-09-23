import { useMemo, useState } from 'react'
import './App.css'
import { AddPoemForm } from './components/AddPoemForm'
import { PoemCard } from './components/PoemCard'
import { PoemReader } from './components/PoemReader'
import { seedPoems } from './data/poems'
import { createPoem, filterPoems } from './lib/poems'
import type { Poem, PoemDraft } from './types'

export default function App() {
  const [poems, setPoems] = useState<Poem[]>(seedPoems)
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(seedPoems[0]?.id ?? null)
  const [showForm, setShowForm] = useState(false)

  const visiblePoems = useMemo(() => filterPoems(poems, query), [poems, query])
  const selectedPoem = poems.find((poem) => poem.id === selectedId) ?? null

  function handleAdd(draft: PoemDraft) {
    const poem = createPoem(draft, poems)
    setPoems((prev) => [poem, ...prev])
    setSelectedId(poem.id)
    setShowForm(false)
    setQuery('')
  }

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__brand">
          <span className="app__mark" aria-hidden="true" />
          <div>
            <h1 className="app__title">The Poet&rsquo;s Vault</h1>
            <p className="app__tagline">Browse, read, and curate a collection of verse.</p>
          </div>
        </div>
        <button
          type="button"
          className="app__add-toggle"
          onClick={() => setShowForm((prev) => !prev)}
        >
          {showForm ? 'Close' : '+ Add poem'}
        </button>
      </header>

      <main className="app__main">
        <section className="app__library" aria-label="Poem library">
          <div className="app__search">
            <input
              type="search"
              className="app__search-input"
              placeholder="Search by title, author, or tag"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search poems"
            />
            <span className="app__count">
              {visiblePoems.length} of {poems.length}
            </span>
          </div>

          {showForm && <AddPoemForm onAdd={handleAdd} />}

          <ul className="app__list">
            {visiblePoems.map((poem) => (
              <li key={poem.id}>
                <PoemCard
                  poem={poem}
                  active={poem.id === selectedId}
                  onSelect={(selected) => setSelectedId(selected.id)}
                />
              </li>
            ))}
            {visiblePoems.length === 0 && (
              <li className="app__empty">No poems match &ldquo;{query}&rdquo;.</li>
            )}
          </ul>
        </section>

        <section className="app__reader" aria-label="Reader">
          <PoemReader poem={selectedPoem} />
        </section>
      </main>

      <footer className="app__footer">
        <p>
          The Poet&rsquo;s Vault · {poems.length} poems in the collection
        </p>
      </footer>
    </div>
  )
}
