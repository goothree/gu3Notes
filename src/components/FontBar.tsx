import { useMemo, useState } from 'react'
import { DEFAULT_NOTE_FONT, getSystemFonts } from '../lib/systemFonts'

interface FontBarProps {
  value?: string
  onChange: (fontFamily: string) => void
}

export function FontBar({ value, onChange }: FontBarProps) {
  const fonts = useMemo(() => getSystemFonts(), [])
  const [open, setOpen] = useState(false)
  const current = value || DEFAULT_NOTE_FONT

  return (
    <div className="font-bar">
      <label className="font-bar-label" htmlFor="note-font">
        Font
      </label>
      <div className="font-bar-control">
        <select
          id="note-font"
          className="font-select"
          value={current}
          style={{ fontFamily: current }}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          aria-label="Note font"
          aria-expanded={open}
        >
          {fonts.map((f) => (
            <option key={f.family} value={f.family} style={{ fontFamily: f.family }}>
              {f.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
