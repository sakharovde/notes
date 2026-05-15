import type { MarkdownDocument } from '@notes/core'

export type EditorMode = 'read' | 'edit'

export interface EditorDocumentState {
  readonly document: MarkdownDocument
  readonly isDirty: boolean
}

export interface MarkdownEditorAdapter {
  readonly mode: EditorMode
  load(document: MarkdownDocument): void
  getMarkdown(): string
}

export interface EditorProvider {
  createEditor(initialDocument: MarkdownDocument): MarkdownEditorAdapter
}
