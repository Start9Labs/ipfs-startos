import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.43.2:1',
  releaseNotes: {
    en_US: 'IPFS stops without waiting for a running health check to finish.',
    es_ES:
      'IPFS se detiene sin esperar a que termine una comprobación de estado en curso.',
    de_DE:
      'IPFS wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.',
    pl_PL:
      'IPFS zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.',
    fr_FR:
      'IPFS s’arrête sans attendre la fin d’une vérification d’état en cours.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
