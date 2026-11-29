import { RELEASE_HISTORY_URL } from '@main/services/AppUpdaterService'

import type { NetworkEndpoint } from './types'

/** Built-in URLs use their owning services' resolution, including the updater's country detection. */
export async function builtinEndpoints(): Promise<readonly NetworkEndpoint[]> {
  return [{ id: 'update', url: RELEASE_HISTORY_URL }]
}
