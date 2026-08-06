import { findParentNode, wrappingInputRule } from '@tiptap/core'
import { BulletList, bulletListInputRegex } from '@tiptap/extension-list'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import {
  getDefaultBulletStyle,
  isBulletStyleId,
  type BulletStyleId,
} from '../lib/bulletStyles'

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    styledBulletList: {
      /** Toggle a bullet list using the given marker style. */
      toggleBulletListStyle: (listStyleType: BulletStyleId) => ReturnType
    }
  }
}

function resolveStyle(value: unknown): BulletStyleId {
  if (typeof value === 'string' && isBulletStyleId(value)) return value
  return getDefaultBulletStyle()
}

/**
 * Bullet list with a persisted marker style (`data-bullet` on `<ul>`).
 *
 * Nested lists created by Tab/`sinkListItem` get schema default attrs (null),
 * so a plugin materializes the user's saved default onto any new list that
 * still has a null style — same paradigm as top-level lists.
 */
export const StyledBulletList = BulletList.extend({
  addAttributes() {
    return {
      listStyleType: {
        // null = unset; filled in from the saved default (including after indent)
        default: null,
        parseHTML: (element: HTMLElement) => {
          const fromData = element.getAttribute('data-bullet')
          if (fromData && isBulletStyleId(fromData)) return fromData
          const css = element.style.listStyleType
          if (css && isBulletStyleId(css)) return css
          return null
        },
        renderHTML: (attributes: { listStyleType?: string | null }) => {
          return { 'data-bullet': resolveStyle(attributes.listStyleType) }
        },
      },
    }
  },

  addCommands() {
    return {
      /** Toolbar main button / shortcut: off if any bullet list, else on with default style. */
      toggleBulletList:
        () =>
        ({ commands, state }) => {
          const parent = findParentNode((node) => node.type.name === this.name)(state.selection)
          if (parent) {
            return commands.toggleList(
              this.name,
              this.options.itemTypeName,
              this.options.keepMarks,
            )
          }
          return commands.toggleBulletListStyle(getDefaultBulletStyle())
        },

      /** Apply a marker style to the innermost list (incl. indented); no-op if already set. */
      toggleBulletListStyle:
        (listStyleType: BulletStyleId) =>
        ({ tr, state, dispatch, commands }) => {
          const parent = findParentNode((node) => node.type.name === this.name)(state.selection)

          if (parent) {
            const current = resolveStyle(parent.node.attrs.listStyleType)
            if (current === listStyleType) return true
            if (dispatch) {
              tr.setNodeMarkup(parent.pos, undefined, {
                ...parent.node.attrs,
                listStyleType,
              })
            }
            return true
          }

          return commands.toggleList(
            this.name,
            this.options.itemTypeName,
            this.options.keepMarks,
            { listStyleType },
          )
        },
    }
  },

  addInputRules() {
    return [
      wrappingInputRule({
        find: bulletListInputRegex,
        type: this.type,
        getAttributes: () => ({ listStyleType: getDefaultBulletStyle() }),
      }),
    ]
  },

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey('bulletListDefaultStyle'),
        appendTransaction: (transactions, _oldState, newState) => {
          if (!transactions.some((transaction) => transaction.docChanged)) return null

          const style = getDefaultBulletStyle()
          let tr = newState.tr
          let modified = false

          newState.doc.descendants((node, pos) => {
            if (node.type.name !== this.name) return
            // Only fill in unset styles (e.g. nested lists from sinkListItem)
            if (node.attrs.listStyleType != null) return
            tr = tr.setNodeMarkup(pos, undefined, {
              ...node.attrs,
              listStyleType: style,
            })
            modified = true
          })

          return modified ? tr : null
        },
      }),
    ]
  },
})
