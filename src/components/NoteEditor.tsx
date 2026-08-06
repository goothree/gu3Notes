import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { TextStyle } from '@tiptap/extension-text-style'
import { Color } from '@tiptap/extension-color'
import Highlight from '@tiptap/extension-highlight'
import Underline from '@tiptap/extension-underline'
import Placeholder from '@tiptap/extension-placeholder'
import { useEffect, useRef } from 'react'
import type { Note } from '../types'
import { DEFAULT_NOTE_FONT } from '../lib/systemFonts'
import { FontBar } from './FontBar'
import { Toolbar } from './Toolbar'

interface NoteEditorProps {
  note: Note
  onChange: (patch: Partial<Pick<Note, 'title' | 'content' | 'fontFamily'>>) => void
}

export function NoteEditor({ note, onChange }: NoteEditorProps) {
  const noteIdRef = useRef(note.id)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      Underline,
      Placeholder.configure({
        placeholder: 'Start writing…',
      }),
    ],
    content: note.content || '',
    editorProps: {
      attributes: {
        class: 'prose-editor',
        spellcheck: 'true',
      },
    },
    onUpdate: ({ editor: ed }) => {
      onChangeRef.current({ content: ed.getHTML() })
    },
  })

  useEffect(() => {
    if (!editor) return
    if (noteIdRef.current !== note.id) {
      noteIdRef.current = note.id
      editor.commands.setContent(note.content || '', { emitUpdate: false })
    }
  }, [note.id, note.content, editor])

  const fontFamily = note.fontFamily || DEFAULT_NOTE_FONT

  return (
    <div className="editor-pane">
      <input
        className="note-title"
        value={note.title}
        onChange={(e) => onChange({ title: e.target.value })}
        placeholder="Untitled"
        aria-label="Note title"
      />
      <FontBar
        value={fontFamily}
        onChange={(next) => onChange({ fontFamily: next })}
      />
      <Toolbar editor={editor} />
      <div
        className="editor-surface"
        style={{ ['--note-font' as string]: fontFamily }}
        onMouseDown={(e) => {
          if ((e.target as HTMLElement).closest('.ProseMirror')) return
          e.preventDefault()
          editor?.chain().focus('end').run()
        }}
      >
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}
