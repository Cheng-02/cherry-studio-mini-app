import { IpcError, IpcErrorCode } from '@shared/ipc/errors/IpcError'
import type { IpcRequestSchemas } from '@shared/ipc/schemas/ipcSchemas'
import type { IpcHandlersFor } from '@shared/ipc/types'

import { appHandlers } from './app'
import { backupHandlers } from './backup'
import { externalAppHandlers } from './externalApp'
import { fileHandlers } from './file'
import { fileObservationHandlers } from './fileObservation'
import { miniAppHandlers } from './miniApp'
import { navigationHandlers } from './navigation'
import { notificationHandlers } from './notification'
import { printHandlers } from './print'
import { profileHandlers } from './profile'
import { proxyHandlers } from './proxy'
import { systemHandlers } from './system'
import { tabHandlers } from './tab'
import { webviewHandlers } from './webview'
import { windowHandlers } from './window'

/**
 * Routes whose domain was removed together with the agent / AI / MCP /
 * knowledge stack. The shared IPC contract still declares them so the
 * remaining renderer code keeps type-checking; dispatching one is reported as
 * an explicit error instead of a silent `undefined`.
 */
const removedRoute = (route: string): never => {
  throw new IpcError(IpcErrorCode.ROUTE_NOT_FOUND, `Route not available in this build: ${route}`)
}

const removedHandlers = new Proxy(
  {},
  {
    get: (_target, route) => () => removedRoute(String(route))
  }
) as IpcHandlersFor<IpcRequestSchemas>

/**
 * Global request handler map. Real handlers are spread over the removal
 * fallback: every route the shared contract declares is either implemented
 * below or answers with ROUTE_NOT_FOUND.
 */
export const ipcHandlers: IpcHandlersFor<IpcRequestSchemas> = {
  ...removedHandlers,
  ...appHandlers,
  ...backupHandlers,
  ...externalAppHandlers,
  ...fileHandlers,
  ...fileObservationHandlers,
  ...miniAppHandlers,
  ...navigationHandlers,
  ...notificationHandlers,
  ...printHandlers,
  ...profileHandlers,
  ...proxyHandlers,
  ...systemHandlers,
  ...tabHandlers,
  ...webviewHandlers,
  ...windowHandlers
}
