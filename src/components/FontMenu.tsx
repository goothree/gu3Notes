import { useEffect, useMemo, useRef, useState } from 'react'
import { DEFAULT_NOTE_FONT, getSystemFonts } from '../lib/systemFonts'

interface FontMenuProps {
  value?: string
  onChange: (fontFamily: string) => void
}

export function FontMenu({ value, onChange }: FontMenuProps) {
  const fonts = useMemo(() => getSystemFonts(), [])
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const current = value || DEFAULT_NOTE_FONT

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

  return (
    <div className="font-menu" ref={rootRef}>
      <button
        type="button"
        className={`toolbar-btn font-menu-trigger${open ? ' is-active' : ''}`}
        aria-label="Font"
        aria-haspopup="listbox"
        aria-expanded={open}
        title="Font"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="font-menu-f" style={{ fontFamily: current }}>
          F
        </span>
      </button>

      {open && (
        <ul className="font-menu-list" role="listbox" aria-label="System fonts">
          {fonts.map((f) => {
            const selected = f.family === current
            return (
              <li key={f.family} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={`font-menu-item${selected ? ' is-selected' : ''}`}
                  style={{ fontFamily: f.family }}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    onChange(f.family)
                    setOpen(false)
                  }}
                >
                  {f.label}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
