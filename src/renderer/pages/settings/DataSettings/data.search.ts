import type { SettingsSearchEntry } from '../settingsSearch/types'

// Data settings is one column now; `panel` is kept so older search links still
// resolve. Conditional rows (v1 remigration) and modal-only actions stay out per D8.
export const route = '/settings/data'

export const entries: SettingsSearchEntry[] = [
  {
    anchorId: 'data-app-data',
    titleKey: 'settings.data.app_data.label',
    panel: 'data',
    groupKey: 'settings.data.data.title',
    aliases: ['data directory', '数据目录']
  },
  {
    anchorId: 'data-app-logs',
    titleKey: 'settings.data.app_logs.label',
    panel: 'data',
    groupKey: 'settings.data.data.title',
    aliases: ['logs', '日志']
  },
  {
    anchorId: 'data-clear-cache',
    titleKey: 'settings.data.clear_cache.title',
    panel: 'data',
    groupKey: 'settings.data.data.title',
    aliases: ['cache', '缓存']
  },
  {
    anchorId: 'data-reset',
    titleKey: 'settings.data.data_reset.title',
    panel: 'data',
    groupKey: 'settings.data.data.title',
    aliases: ['reset', '恢复出厂', '清空数据']
  },
  {
    anchorId: 'data-privacy-mode',
    titleKey: 'settings.privacy.enable_privacy_mode',
    panel: 'data',
    groupKey: 'settings.privacy.title'
  }
]
