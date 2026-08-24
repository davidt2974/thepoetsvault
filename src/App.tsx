import { useMemo, useState } from 'react'
import './App.css'
import { seedPoems } from './data/poems'
import { filterPoems } from './lib/poems'
import type { Poem } from './types'
import { PoemCard } from './components/PoemCard'
import { PoemReader } from './components/PoemReader'
import { AddPoemForm } from './components/AddPoemForm'

function App() {
  const [poems, setPoems] = useState<Poem[]>(seedPoems)
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(seedPoems[0]?.id ?? null)
  const [composing, setComposing] = useState(false)

  const visiblePoems = useMemo(() => filterPoems(poems, query), [poems, query])
  const selectedPoem = poems.find((poem) => poem.id === selectedId) ?? null

  function handleAdd(poem: Poem) {
    setPoems((prev) => [poem, ...prev])
    setSelectedId(poem.id)
    setQuery('')
    setComposing(false)
  }

  return (
    <div className="app">
      <header className="masthead">
        <div className="masthead__brand">
          <span className="masthead__mark">❦</span>
          <div>
            <h1>The Poets Vault</h1>
            <p>A curated collection of verse, kept safe and read aloud.</p>
          </div>
        </div>
        <button
          type="button"
          className="btn-primary"
          onClick={() => setComposing((value) => !value)}
        >
          {composing ? 'Close' : 'Add poem'}
        </button>
      </header>

      {composing && (
        <AddPoemForm existingIds={poems.map((poem) => poem.id)} onAdd={handleAdd} />
      )}

      <main className="layout">
        <aside className="sidebar">
          <label className="search">
            <span className="sr-only">Search poems</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, author, or tag…"
            />
          </label>
          <p className="sidebar__count">
            {visiblePoems.length} of {poems.length} poems
          </p>
          <div className="poem-list">
            {visiblePoems.map((poem) => (
              <PoemCard
                key={poem.id}
                poem={poem}
                active={poem.id === selectedId}
                onSelect={setSelectedId}
              />
            ))}
            {visiblePoems.length === 0 && (
              <p className="poem-list__empty">No poems match “{query}”.</p>
            )}
          </div>
        </aside>

        <PoemReader poem={selectedPoem} />
      </main>

      <footer className="site-footer">
        <span>The Poets Vault · {poems.length} poems in the collection</span>
      </footer>
    </div>
  )
}

export default App
