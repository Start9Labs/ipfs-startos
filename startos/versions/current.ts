import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.43.2:2',
  releaseNotes: {
    en_US:
      'IPFS carried over from StartOS 0.3.5 starts after the update. Its first start needs an internet connection.',
    es_ES:
      'IPFS trasladado desde StartOS 0.3.5 se inicia tras la actualización. Su primer inicio necesita conexión a internet.',
    de_DE:
      'Von StartOS 0.3.5 übernommenes IPFS startet nach dem Update. Der erste Start benötigt eine Internetverbindung.',
    pl_PL:
      'IPFS przeniesiony ze StartOS 0.3.5 uruchamia się po aktualizacji. Pierwsze uruchomienie wymaga połączenia z internetem.',
    fr_FR:
      'IPFS repris de StartOS 0.3.5 démarre après la mise à jour. Son premier démarrage nécessite une connexion à Internet.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
