import { useCallback, useEffect, useState } from 'react'
import type { Note } from '../types'

const STORAGE_KEY = 'gu3notes.v1'

function createId(): string {
  return crypto.randomUUID()
}

function createEmptyNote(): Note {
  const now = Date.now()
  return {
    id: createId(),
    title: 'Untitled',
    content: '',
    createdAt: now,
    updatedAt: now,
  }
}

function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return [createEmptyNote()]
    const parsed = JSON.parse(raw) as Note[]
    if (!Array.isArray(parsed) || parsed.length === 0) return [createEmptyNote()]
    return parsed
  } catch {
    return [createEmptyNote()]
  }
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(loadNotes)
  const [activeId, setActiveId] = useState(() => notes[0]?.id ?? '')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  const activeNote = notes.find((n) => n.id === activeId) ?? notes[0]

  const createNote = useCallback(() => {
    const note = createEmptyNote()
    setNotes((prev) => [note, ...prev])
    setActiveId(note.id)
    return note
  }, [])

  const deleteNote = useCallback(
    (id: string) => {
      setNotes((prev) => {
        const next = prev.filter((n) => n.id !== id)
        if (next.length === 0) {
          const fresh = createEmptyNote()
          setActiveId(fresh.id)
          return [fresh]
        }
        if (id === activeId) {
          setActiveId(next[0].id)
        }
        return next
      })
    },
    [activeId],
  )

  const updateNote = useCallback(
    (id: string, patch: Partial<Pick<Note, 'title' | 'content' | 'fontFamily'>>) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              ...patch,
              updatedAt: Date.now(),
            }
          : n,
      ),
    )
  },
  [])

  const selectNote = useCallback((id: string) => {
    setActiveId(id)
  }, [])

  return {
    notes,
    activeNote,
    activeId: activeNote?.id ?? activeId,
    createNote,
    deleteNote,
    updateNote,
    selectNote,
  }
}
