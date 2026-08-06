import type { Note } from '../types'

interface SidebarProps {
  notes: Note[]
  activeId: string
  onSelect: (id: string) => void
  onCreate: () => void
  onDelete: (id: string) => void
  query: string
  onQueryChange: (q: string) => void
}

function formatDate(ts: number): string {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(ts)
}

function previewText(html: string): string {
  const text = html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return text || 'Empty note'
}

export function Sidebar({
  notes,
  activeId,
  onSelect,
  onCreate,
  onDelete,
  query,
  onQueryChange,
}: SidebarProps) {
  const filtered = notes.filter((n) => {
    if (!query.trim()) return true
    const q = query.toLowerCase()
    return (
      n.title.toLowerCase().includes(q) ||
      previewText(n.content).toLowerCase().includes(q)
    )
  })

  return (
    <aside className="sidebar">
      <header className="sidebar-brand">
        <div className="brand-mark" aria-hidden="true" />
        <div>
          <h1 className="brand-name">gu3Notes</h1>
          <p className="brand-tag">Write with color & clarity</p>
        </div>
      </header>

      <div className="sidebar-actions">
        <button type="button" className="btn-new" onClick={onCreate}>
          <span aria-hidden="true">+</span> New note
        </button>
        <label className="search-field">
          <span className="sr-only">Search notes</span>
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search notes…"
          />
        </label>
      </div>

      <ul className="note-list" role="listbox" aria-label="Notes">
        {filtered.map((note) => (
          <li key={note.id}>
            <button
              type="button"
              className={`note-item${note.id === activeId ? ' is-active' : ''}`}
              onClick={() => onSelect(note.id)}
              role="option"
              aria-selected={note.id === activeId}
            >
              <span className="note-item-title">{note.title || 'Untitled'}</span>
              <span className="note-item-preview">{previewText(note.content)}</span>
              <span className="note-item-meta">{formatDate(note.updatedAt)}</span>
            </button>
            <button
              type="button"
              className="note-delete"
              aria-label={`Delete ${note.title || 'Untitled'}`}
              title="Delete note"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(note.id)
              }}
            >
              ×
            </button>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="note-list-empty">No notes match your search.</li>
        )}
      </ul>
    </aside>
  )
}
