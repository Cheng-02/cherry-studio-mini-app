import { CacheService } from '@data/CacheService'
import { DataApiService } from '@data/DataApiService'
import { DbService } from '@data/db/DbService'
import { PreferenceService } from '@data/PreferenceService'
import { RuntimeActivityService } from '@main/core/application/RuntimeActivityService'
import { JobManager } from '@main/core/job/JobManager'
import type { ServiceConstructor } from '@main/core/lifecycle'
import { PowerService } from '@main/core/power/PowerService'
import { SchedulerService } from '@main/core/scheduler/SchedulerService'
import { UtilityProcessManager } from '@main/core/utilityProcess/UtilityProcessManager'
import { WindowManager } from '@main/core/window/WindowManager'
import { MiniAppRuntimeService } from '@main/features/miniApp/runtime/MiniAppRuntimeService'
import { IpcApiService } from '@main/ipc/IpcApiService'
import { AnalyticsService } from '@main/services/AnalyticsService'
import { AppMenuService } from '@main/services/AppMenuService'
import { AppService } from '@main/services/AppService'
import { AppUpdaterService } from '@main/services/AppUpdaterService'
import { AutoBackupService } from '@main/services/AutoBackupService'
import { BinaryManager } from '@main/services/binaryManager'
import { CommandService } from '@main/services/CommandService'
import { ErrorReportingService } from '@main/services/errorReporting'
import {
  DirectoryTreeManager,
  FileManager,
  FileIntakeService,
  FileEditService,
  FileObservationService
} from '@main/services/file'
import { LogRetentionService } from '@main/services/LogRetentionService'
import { MainWindowService } from '@main/services/MainWindowService'
import { MediaProtocolService } from '@main/services/mediaProtocol'
import { NetworkService } from '@main/services/network'
import { NotificationService } from '@main/services/NotificationService'
import { OfficialAnnouncementService } from '@main/services/OfficialAnnouncementService'
import { ProtocolService } from '@main/services/protocol/ProtocolService'
import { ProxyService } from '@main/services/proxy/ProxyService'
import { RuntimeQuitConfirmationService } from '@main/services/RuntimeQuitConfirmationService'
import { ShortcutService } from '@main/services/ShortcutService'
import { StorageMonitorService } from '@main/services/StorageMonitorService'
import { SubWindowService } from '@main/services/SubWindowService'
import { ThemeService } from '@main/services/ThemeService'
import { TrayService } from '@main/services/TrayService'
import { WebviewService } from '@main/services/webview'

/**
 * Centralized service registry.
 * Add services here for both runtime registration and type-safe resolution.
 *
 * Services managed by the lifecycle system should NOT export singleton instances.
 * Main process code accesses services via `application.get('ServiceName')`.
 * The service CLASS is exported for type references (e.g., @DependsOn, ServiceRegistry).
 *
 * Mini-app-only build: the agent / AI / MCP / knowledge / API-gateway / remote
 * stack is gone (see README). Only the desktop shell, the data layer, the mini
 * app runtime and the services they actually reach are registered here.
 */

export const services = {
  WindowManager,
  UtilityProcessManager,
  DbService,
  CacheService,
  DataApiService,
  IpcApiService,
  SubWindowService,
  PreferenceService,
  ErrorReportingService,
  AnalyticsService,
  AppMenuService,
  AppService,
  CommandService,
  FileManager,
  FileEditService,
  FileIntakeService,
  DirectoryTreeManager,
  FileObservationService,
  PowerService,
  RuntimeActivityService,
  RuntimeQuitConfirmationService,
  ShortcutService,
  ThemeService,
  ProtocolService,
  MediaProtocolService,
  ProxyService,
  NetworkService,
  StorageMonitorService,
  LogRetentionService,
  TrayService,
  WebviewService,
  MainWindowService,
  NotificationService,
  OfficialAnnouncementService,
  BinaryManager,
  MiniAppRuntimeService,
  AppUpdaterService,
  AutoBackupService,
  SchedulerService,
  JobManager
} as const

/** Auto-derived service name to instance type mapping */
export type ServiceRegistry = {
  [K in keyof typeof services]: InstanceType<(typeof services)[K]>
}

/** Service list for Application.registerAll() */
export const serviceList = Object.values(services) as ServiceConstructor[]
