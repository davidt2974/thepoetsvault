import { useState } from 'react'
import type { NewPoemInput, Poem } from '../types'
import { createPoem } from '../lib/poems'

interface AddPoemFormProps {
  existingIds: string[]
  onAdd: (poem: Poem) => void
}

const emptyForm: NewPoemInput = { title: '', author: '', body: '', tags: '', year: '' }

export function AddPoemForm({ existingIds, onAdd }: AddPoemFormProps) {
  const [form, setForm] = useState<NewPoemInput>(emptyForm)
  const [error, setError] = useState<string | null>(null)

  function update<K extends keyof NewPoemInput>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const poem = createPoem(form, existingIds)
      onAdd(poem)
      setForm(emptyForm)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add poem.')
    }
  }

  return (
    <form className="add-form" onSubmit={handleSubmit} aria-label="Add a poem to the vault">
      <h2 className="add-form__title">Add to the vault</h2>
      <div className="field-row">
        <label className="field">
          <span>Title</span>
          <input
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder="A Dream Within a Dream"
          />
        </label>
        <label className="field">
          <span>Author</span>
          <input
            value={form.author}
            onChange={(e) => update('author', e.target.value)}
            placeholder="Edgar Allan Poe"
          />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Year (optional)</span>
          <input
            value={form.year}
            onChange={(e) => update('year', e.target.value)}
            placeholder="1849"
            inputMode="numeric"
          />
        </label>
        <label className="field">
          <span>Tags (comma separated)</span>
          <input
            value={form.tags}
            onChange={(e) => update('tags', e.target.value)}
            placeholder="dreams, time"
          />
        </label>
      </div>
      <label className="field">
        <span>Verse</span>
        <textarea
          value={form.body}
          onChange={(e) => update('body', e.target.value)}
          placeholder={'Take this kiss upon the brow!\nAnd, in parting from you now...'}
          rows={5}
        />
      </label>
      {error && (
        <p className="add-form__error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn-primary">
        Save poem
      </button>
    </form>
  )
}
