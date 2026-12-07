import { i18nT } from '../../i18n/t'
import type { McpServer } from '../../types'
import { timeAgo } from '../../utils/timeAgo'

const HINTS = {
  command_not_found: () => i18nT('pages.overview.mcpTab.last_error_hint_command_not_found'),
  auth_rejected: () => i18nT('pages.overview.mcpTab.last_error_hint_auth_rejected'),
  env_missing: () => i18nT('pages.overview.mcpTab.last_error_hint_env_missing'),
  timeout: () => i18nT('pages.overview.mcpTab.last_error_hint_timeout'),
} as const

/** When a server's latest failed probe happened, what it said, and one fix hint.
 *
 *  The error text is left out when the row already shows it as its own probe
 *  error, so the same sentence does not appear twice; the time and the hint stay.
 *  Absent `lastError` (no failure on record) renders nothing. */
export default function McpLastFailure({ row }: { row: McpServer }) {
  if (!row.lastError) return null
  const when = timeAgo(row.lastFailedAt ?? 0)
  const shownAbove = row.status === 'error' && row.error === row.lastError
  return (
    <div className="mt-0.5 text-[12px] text-muted break-words" data-testid="mcp-last-failure">
      <div>
        {shownAbove
          ? i18nT('pages.overview.mcpTab.last_failed', { when })
          : i18nT('pages.overview.mcpTab.last_failed_error', { when, error: row.lastError })}
      </div>
      {row.lastErrorHint ? (
        <div className="text-warn" data-testid="mcp-last-failure-hint">
          {HINTS[row.lastErrorHint]()}
        </div>
      ) : null}
    </div>
  )
}
