import { useEffect, useState, type ReactNode } from 'react'
import type { Editor } from '@tiptap/react'
import type { HighlightColor, TextColor } from '../types'
import {
  DEFAULT_FONT_SIZE,
  parseFontSize,
  toFontSizeCss,
  type FontSizePx,
} from '../lib/fontSizes'
import { DEFAULT_NOTE_FONT } from '../lib/systemFonts'
import { FontMenu } from './FontMenu'
import { SizeMenu } from './SizeMenu'

const TEXT_COLORS: { value: TextColor; label: string }[] = [
  { value: '#1a1a1a', label: 'Ink' },
  { value: '#c23b22', label: 'Coral' },
  { value: '#2d6a4f', label: 'Forest' },
  { value: '#1d4e89', label: 'Ocean' },
  { value: '#9a3412', label: 'Rust' },
  { value: '#6b21a8', label: 'Plum' },
]

const HIGHLIGHTS: { value: HighlightColor; label: string }[] = [
  { value: '#fef08a', label: 'Yellow' },
  { value: '#bbf7d0', label: 'Mint' },
  { value: '#bfdbfe', label: 'Sky' },
  { value: '#fecaca', label: 'Rose' },
  { value: '#e9d5ff', label: 'Lilac' },
]

interface ToolbarProps {
  editor: Editor | null
}

/** Keep toolbar in sync with caret/selection mark changes. */
function useEditorTick(editor: Editor | null) {
  const [, setTick] = useState(0)
  useEffect(() => {
    if (!editor) return
    const update = () => setTick((t) => t + 1)
    editor.on('selectionUpdate', update)
    editor.on('transaction', update)
    return () => {
      editor.off('selectionUpdate', update)
      editor.off('transaction', update)
    }
  }, [editor])
}

function ToolbarButton({
  onClick,
  active,
  disabled,
  label,
  children,
}: {
  onClick: () => void
  active?: boolean
  disabled?: boolean
  label: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      className={`toolbar-btn${active ? ' is-active' : ''}`}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-pressed={active}
      title={label}
    >
      {children}
    </button>
  )
}

export function Toolbar({ editor }: ToolbarProps) {
  useEditorTick(editor)
  if (!editor) return null

  const textStyle = editor.getAttributes('textStyle') as {
    fontFamily?: string | null
    fontSize?: string | null
  }
  const fontFamily = textStyle.fontFamily || DEFAULT_NOTE_FONT
  const fontSize = parseFontSize(textStyle.fontSize ?? DEFAULT_FONT_SIZE)

  const setFontFamily = (next: string) => {
    editor.chain().focus().setFontFamily(next).run()
  }

  const setFontSize = (next: FontSizePx) => {
    editor.chain().focus().setFontSize(toFontSizeCss(next)).run()
  }

  return (
    <div className="toolbar" role="toolbar" aria-label="Formatting">
      <div className="toolbar-group">
        <ToolbarButton
          label="Undo"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
        >
          <UndoIcon />
        </ToolbarButton>
        <ToolbarButton
          label="Redo"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
        >
          <RedoIcon />
        </ToolbarButton>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group" aria-label="Font and size">
        <FontMenu value={fontFamily} onChange={setFontFamily} />
        <SizeMenu size={fontSize} fontFamily={fontFamily} onChange={setFontSize} />
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group">
        <ToolbarButton
          label="Bold"
          active={editor.isActive('bold')}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <span className="toolbar-letter">B</span>
        </ToolbarButton>
        <ToolbarButton
          label="Italic"
          active={editor.isActive('italic')}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <span className="toolbar-letter italic">I</span>
        </ToolbarButton>
        <ToolbarButton
          label="Underline"
          active={editor.isActive('underline')}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <span className="toolbar-letter underline">U</span>
        </ToolbarButton>
        <ToolbarButton
          label="Strikethrough"
          active={editor.isActive('strike')}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <span className="toolbar-letter strike">S</span>
        </ToolbarButton>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group">
        <ToolbarButton
          label="Heading 1"
          active={editor.isActive('heading', { level: 1 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        >
          H1
        </ToolbarButton>
        <ToolbarButton
          label="Heading 2"
          active={editor.isActive('heading', { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          H2
        </ToolbarButton>
        <ToolbarButton
          label="Heading 3"
          active={editor.isActive('heading', { level: 3 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          H3
        </ToolbarButton>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group">
        <ToolbarButton
          label="Bullet list"
          active={editor.isActive('bulletList')}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <BulletIcon />
        </ToolbarButton>
        <ToolbarButton
          label="Numbered list"
          active={editor.isActive('orderedList')}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <NumberIcon />
        </ToolbarButton>
        <ToolbarButton
          label="Blockquote"
          active={editor.isActive('blockquote')}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <QuoteIcon />
        </ToolbarButton>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group color-group">
        <span className="toolbar-label">Color</span>
        {TEXT_COLORS.map((c) => (
          <button
            key={c.value}
            type="button"
            className={`swatch text-swatch${editor.isActive('textStyle', { color: c.value }) ? ' is-active' : ''}`}
            style={{ backgroundColor: c.value }}
            aria-label={`Text color ${c.label}`}
            title={c.label}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor.chain().focus().setColor(c.value).run()}
          />
        ))}
        <button
          type="button"
          className="toolbar-btn subtle"
          aria-label="Clear text color"
          title="Clear color"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => editor.chain().focus().unsetColor().run()}
        >
          ×
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group color-group">
        <span className="toolbar-label">Highlight</span>
        {HIGHLIGHTS.map((c) => (
          <button
            key={c.value}
            type="button"
            className={`swatch highlight-swatch${editor.isActive('highlight', { color: c.value }) ? ' is-active' : ''}`}
            style={{ backgroundColor: c.value }}
            aria-label={`Highlight ${c.label}`}
            title={c.label}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() =>
              editor.chain().focus().toggleHighlight({ color: c.value }).run()
            }
          />
        ))}
        <button
          type="button"
          className="toolbar-btn subtle"
          aria-label="Clear highlight"
          title="Clear highlight"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => editor.chain().focus().unsetHighlight().run()}
        >
          ×
        </button>
      </div>
    </div>
  )
}

function UndoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 14L4 9l5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 9h10a6 6 0 0 1 0 12h-3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function RedoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 14l5-5-5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 9H10a6 6 0 0 0 0 12h3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function BulletIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="5" cy="7" r="1.5" fill="currentColor" />
      <circle cx="5" cy="12" r="1.5" fill="currentColor" />
      <circle cx="5" cy="17" r="1.5" fill="currentColor" />
      <path d="M10 7h10M10 12h10M10 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function NumberIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h2v8M4 15h4M10 7h10M10 12h10M10 17h10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function QuoteIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.17 15.5c1.3 0 2.33-1.05 2.33-2.33 0-1.3-1.03-2.34-2.33-2.34-.2 0-.4.03-.58.08.36-1.22 1.4-2.16 2.74-2.41v-1.5c-2.6.35-4.5 2.55-4.5 5.17 0 1.78 1.46 3.33 3.34 3.33zm9 0c1.3 0 2.33-1.05 2.33-2.33 0-1.3-1.03-2.34-2.33-2.34-.2 0-.4.03-.58.08.36-1.22 1.4-2.16 2.74-2.41v-1.5c-2.6.35-4.5 2.55-4.5 5.17 0 1.78 1.46 3.33 3.34 3.33z" />
    </svg>
  )
}
