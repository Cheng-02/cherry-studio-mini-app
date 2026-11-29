import { notificationRecordService } from '@data/services/NotificationRecordService'
import { t } from '@main/i18n'
import type { ConversationNavigationTarget } from '@shared/types/navigation'

import { openNotificationInMainWindow, openRouteInMainWindow } from './mainWindowNavigation'

/**
 * Resolve a notification click to a route. The mini-app-only build has neither
 * conversations nor a knowledge base; those notification targets can only fall
 * back to the notification center.
 */
export async function activateNotification(id: string): Promise<void> {
  const record = notificationRecordService.getById(id)
  if (!record) throw new Error(t('notification.center.target_unavailable'))
  notificationRecordService.markRead(id)
  const target = record.target
  if (!target) return
  if (target.kind === 'settings') {
    openRouteInMainWindow(`/settings/${target.tab}`)
    return
  }
  openNotificationInMainWindow(id)
}

/** Kept for notification producers that still format a conversation title. */
export function resolveNotificationConversationName(
  target: ConversationNavigationTarget,
  fallback = target.conversationType === 'agent' ? t('agent.session.new') : t('chat.conversation.new')
): string {
  return fallback
}
