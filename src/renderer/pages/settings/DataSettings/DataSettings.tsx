import type { FC } from 'react'

import { SettingsContentColumn } from '@renderer/components/SettingsPrimitives'
import { useTheme } from '@renderer/hooks/useTheme'

import BasicDataSettings from './BasicDataSettings'

/**
 * Mini-app-only build: local data location, cache cleanup, log retention,
 * reset and the privacy switch. Backup/restore, WebDAV, S3 and Nutstore were
 * removed with the chat/agent stack — mini apps are web pages whose login
 * state lives in Chromium's partitions, not in an archive.
 */
const DataSettings: FC = () => {
  const { theme } = useTheme()

  return (
    <SettingsContentColumn theme={theme}>
      <BasicDataSettings />
    </SettingsContentColumn>
  )
}

export default DataSettings
