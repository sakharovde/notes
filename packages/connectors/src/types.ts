export interface ConnectorAuth {
  readonly token: string
}

export interface ConnectorCapabilities {
  readonly provider: 'github' | 'gitlab' | 'bitbucket' | 'filesystem'
  readonly transport: 'rest' | 'native'
}

export interface GitProviderConnector {
  readonly capabilities: ConnectorCapabilities
}
