import { findParentNode, wrappingInputRule } from '@tiptap/core'
import { BulletList, bulletListInputRegex } from '@tiptap/extension-list'
import {
  DEFAULT_BULLET_STYLE,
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

/**
 * Bullet list with a persisted marker style (`data-bullet` on `<ul>`).
 *
 * Note: TipTap's `updateAttributes` does not walk ancestors for an empty
 * caret selection, so style changes must use `findParentNode` + `setNodeMarkup`.
 */
export const StyledBulletList = BulletList.extend({
  addAttributes() {
    return {
      listStyleType: {
        default: DEFAULT_BULLET_STYLE,
        parseHTML: (element: HTMLElement) => {
          const fromData = element.getAttribute('data-bullet')
          if (fromData && isBulletStyleId(fromData)) return fromData
          const css = element.style.listStyleType
          if (css && isBulletStyleId(css)) return css
          return DEFAULT_BULLET_STYLE
        },
        renderHTML: (attributes: { listStyleType?: string | null }) => {
          const style =
            attributes.listStyleType && isBulletStyleId(attributes.listStyleType)
              ? attributes.listStyleType
              : DEFAULT_BULLET_STYLE
          return { 'data-bullet': style }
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

      /** Apply a marker style (turn on or change); no-op if already that style. */
      toggleBulletListStyle:
        (listStyleType: BulletStyleId) =>
        ({ tr, state, dispatch, commands }) => {
          const parent = findParentNode((node) => node.type.name === this.name)(state.selection)

          if (parent) {
            const current =
              (parent.node.attrs.listStyleType as string | undefined) || DEFAULT_BULLET_STYLE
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
})
