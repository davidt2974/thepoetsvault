import { useState } from 'react'
import type { PoemDraft } from '../types'
import { parseTags, validateDraft } from '../lib/poems'

interface AddPoemFormProps {
  onAdd: (draft: PoemDraft) => void
}

const emptyForm = {
  title: '',
  author: '',
  year: '',
  tags: '',
  body: '',
}

export function AddPoemForm({ onAdd }: AddPoemFormProps) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function update(field: keyof typeof emptyForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const draft: PoemDraft = {
      title: form.title,
      author: form.author,
      year: form.year.trim() ? Number(form.year) : undefined,
      tags: parseTags(form.tags),
      lines: form.body.split('\n'),
    }
    const result = validateDraft(draft)
    if (!result.valid) {
      setErrors(result.errors)
      return
    }
    onAdd(draft)
    setForm(emptyForm)
    setErrors({})
  }

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      <h2 className="add-form__title">Add to the vault</h2>

      <label className="field">
        <span className="field__label">Title</span>
        <input
          className="field__input"
          value={form.title}
          onChange={(event) => update('title', event.target.value)}
          placeholder="Ode to the Morning"
        />
        {errors.title && <span className="field__error">{errors.title}</span>}
      </label>

      <div className="field-row">
        <label className="field">
          <span className="field__label">Author</span>
          <input
            className="field__input"
            value={form.author}
            onChange={(event) => update('author', event.target.value)}
            placeholder="Jane Doe"
          />
          {errors.author && <span className="field__error">{errors.author}</span>}
        </label>

        <label className="field field--year">
          <span className="field__label">Year</span>
          <input
            className="field__input"
            value={form.year}
            onChange={(event) => update('year', event.target.value)}
            placeholder="2024"
            inputMode="numeric"
          />
          {errors.year && <span className="field__error">{errors.year}</span>}
        </label>
      </div>

      <label className="field">
        <span className="field__label">Tags</span>
        <input
          className="field__input"
          value={form.tags}
          onChange={(event) => update('tags', event.target.value)}
          placeholder="love, nature, dawn"
        />
        <span className="field__hint">Separate tags with commas.</span>
      </label>

      <label className="field">
        <span className="field__label">Verse</span>
        <textarea
          className="field__input field__textarea"
          value={form.body}
          onChange={(event) => update('body', event.target.value)}
          placeholder={'One line per row.\nLeave a blank row for a stanza break.'}
          rows={6}
        />
        {errors.lines && <span className="field__error">{errors.lines}</span>}
      </label>

      <button type="submit" className="add-form__submit">
        Add poem
      </button>
    </form>
  )
}
