import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { NoteEditor } from './components/NoteEditor'
import { useNotes } from './hooks/useNotes'
import './App.css'

function App() {
  const { notes, activeNote, activeId, createNote, deleteNote, updateNote, selectNote } =
    useNotes()
  const [query, setQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!activeNote) return null

  return (
    <div className={`app${sidebarOpen ? ' sidebar-open' : ''}`}>
      <div
        className="sidebar-backdrop"
        onClick={() => setSidebarOpen(false)}
        aria-hidden={!sidebarOpen}
      />
      <Sidebar
        notes={notes}
        activeId={activeId}
        onSelect={(id) => {
          selectNote(id)
          setSidebarOpen(false)
        }}
        onCreate={() => {
          createNote()
          setSidebarOpen(false)
        }}
        onDelete={deleteNote}
        query={query}
        onQueryChange={setQuery}
      />
      <main className="main">
        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle notes list"
          onClick={() => setSidebarOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <NoteEditor
          key={activeNote.id}
          note={activeNote}
          onChange={(patch) => updateNote(activeNote.id, patch)}
        />
      </main>
    </div>
  )
}

export default App
