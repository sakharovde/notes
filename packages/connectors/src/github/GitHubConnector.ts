import type { DocumentMetadata, DocumentSource, MarkdownDocument, RepositoryRef } from '@notes/core'
import { Octokit } from 'octokit'

import type { ConnectorAuth, ConnectorCapabilities, GitProviderConnector } from '../types'

export interface GitHubConnectorOptions {
  readonly auth: ConnectorAuth
  readonly baseUrl?: string
}

export class GitHubConnector implements DocumentSource, GitProviderConnector {
  readonly capabilities: ConnectorCapabilities = {
    provider: 'github',
    transport: 'rest',
  }

  readonly octokit: Octokit

  constructor(options: GitHubConnectorOptions) {
    this.octokit = new Octokit({
      auth: options.auth.token,
      baseUrl: options.baseUrl,
    })
  }

  async listDocuments(_repository: RepositoryRef): Promise<readonly DocumentMetadata[]> {
    throw new Error('GitHub document listing is not implemented yet.')
  }

  async readDocument(_repository: RepositoryRef, _path: string): Promise<MarkdownDocument> {
    throw new Error('GitHub document reading is not implemented yet.')
  }
}
