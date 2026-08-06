import { useEffect, useRef, useState } from 'react'
import type { Editor } from '@tiptap/react'
import {
  BULLET_STYLES,
  getBulletStyle,
  getDefaultBulletStyle,
  setDefaultBulletStyle,
  type BulletStyleId,
} from '../lib/bulletStyles'

interface BulletMenuProps {
  editor: Editor
}

export function BulletMenu({ editor }: BulletMenuProps) {
  const [open, setOpen] = useState(false)
  const [defaultStyle, setDefaultStyle] = useState<BulletStyleId>(() => getDefaultBulletStyle())
  const rootRef = useRef<HTMLDivElement>(null)

  const active = editor.isActive('bulletList')
  const activeStyle = active
    ? getBulletStyle(editor.getAttributes('bulletList').listStyleType as string | undefined).id
    : null
  const preview = getBulletStyle(defaultStyle)

  useEffect(() => {
    if (!open) return

    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const toggleWithDefault = () => {
    editor.chain().focus().toggleBulletList().run()
    setOpen(false)
  }

  const chooseStyle = (id: BulletStyleId) => {
    setDefaultBulletStyle(id)
    setDefaultStyle(id)
    editor.chain().focus().toggleBulletListStyle(id).run()
    setOpen(false)
  }

  return (
    <div className="bullet-menu" ref={rootRef}>
      <div className="bullet-menu-split">
        <button
          type="button"
          className={`toolbar-btn bullet-menu-main${active ? ' is-active' : ''}`}
          aria-label={`Bullet list (${preview.label})`}
          aria-pressed={active}
          title={`Bullet list · ${preview.label}`}
          onMouseDown={(e) => e.preventDefault()}
          onClick={toggleWithDefault}
        >
          <span className="bullet-menu-preview" aria-hidden="true">
            <span className="bullet-menu-glyph">{preview.glyph}</span>
            <span className="bullet-menu-lines">
              <span />
              <span />
              <span />
            </span>
          </span>
        </button>
        <button
          type="button"
          className={`toolbar-btn bullet-menu-chevron${open ? ' is-active' : ''}`}
          aria-label="Choose bullet style"
          aria-haspopup="listbox"
          aria-expanded={open}
          title="Bullet styles"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setOpen((v) => !v)}
        >
          <ChevronIcon />
        </button>
      </div>

      {open && (
        <ul className="font-menu-list bullet-menu-list" role="listbox" aria-label="Bullet styles">
          {BULLET_STYLES.map((style) => {
            const selected = style.id === defaultStyle
            const inUse = style.id === activeStyle
            return (
              <li key={style.id} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={`font-menu-item bullet-menu-item${selected ? ' is-selected' : ''}${inUse ? ' is-active-style' : ''}`}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => chooseStyle(style.id)}
                >
                  <span className="bullet-menu-item-glyph" aria-hidden="true">
                    {style.glyph}
                  </span>
                  <span className="bullet-menu-item-label">{style.label}</span>
                  {selected && <span className="bullet-menu-item-default">Default</span>}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function ChevronIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.5 4.5L6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
