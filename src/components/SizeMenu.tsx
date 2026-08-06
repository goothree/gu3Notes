import { useEffect, useRef, useState } from 'react'
import {
  DEFAULT_FONT_SIZE,
  FONT_SIZES,
  type FontSizePx,
} from '../lib/fontSizes'
import { DEFAULT_NOTE_FONT } from '../lib/systemFonts'

interface SizeMenuProps {
  size: FontSizePx
  fontFamily: string
  onChange: (size: FontSizePx) => void
}

export function SizeMenu({ size, fontFamily, onChange }: SizeMenuProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const current = size || DEFAULT_FONT_SIZE
  const face = fontFamily || DEFAULT_NOTE_FONT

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
    <div className="font-menu size-menu" ref={rootRef}>
      <button
        type="button"
        className={`toolbar-btn size-menu-trigger${open ? ' is-active' : ''}`}
        aria-label="Font size"
        aria-haspopup="listbox"
        aria-expanded={open}
        title="Font size"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="size-menu-number" style={{ fontFamily: face }}>
          {current}
        </span>
      </button>

      {open && (
        <ul className="font-menu-list" role="listbox" aria-label="Font sizes">
          {FONT_SIZES.map((s) => {
            const selected = s === current
            return (
              <li key={s} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={`font-menu-item${selected ? ' is-selected' : ''}`}
                  style={{ fontFamily: face }}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    onChange(s)
                    setOpen(false)
                  }}
                >
                  {s}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
