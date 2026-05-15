export type DocumentId = string
export type RepositoryId = string
export type RevisionId = string

export interface MarkdownDocument {
  readonly id: DocumentId
  readonly path: string
  readonly content: string
  readonly revision?: RevisionId
}

export interface DocumentMetadata {
  readonly path: string
  readonly title?: string
  readonly revision?: RevisionId
}

export interface RepositoryRef {
  readonly id: RepositoryId
  readonly owner: string
  readonly name: string
  readonly defaultBranch?: string
}

export interface DocumentSource {
  listDocuments(repository: RepositoryRef): Promise<readonly DocumentMetadata[]>
  readDocument(repository: RepositoryRef, path: string): Promise<MarkdownDocument>
}
