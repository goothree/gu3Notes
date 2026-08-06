export interface Note {
  id: string
  title: string
  content: string
  /** CSS font-family for the note body; empty means the app default */
  fontFamily?: string
  updatedAt: number
  createdAt: number
}

export type TextColor =
  | '#1a1a1a'
  | '#c23b22'
  | '#2d6a4f'
  | '#1d4e89'
  | '#9a3412'
  | '#6b21a8'

export type HighlightColor =
  | '#fef08a'
  | '#bbf7d0'
  | '#bfdbfe'
  | '#fecaca'
  | '#e9d5ff'
  | 'transparent'
