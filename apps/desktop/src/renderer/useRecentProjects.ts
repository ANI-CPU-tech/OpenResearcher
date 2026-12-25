import type { RecentProject } from '@openresearcher/contracts'
import { useCallback, useEffect, useState } from 'react'

/**
 * The recently opened projects, newest first. Loads when `enabled` turns true (for example when a
 * menu opens); `reload` loads again after a project was opened or created. A failed load shows an
 * empty list: the list is a shortcut, never the only way to open a project.
 */
export function useRecentProjects(enabled = true): {
  recent: RecentProject[]
  reload: () => Promise<void>
} {
  const [recent, setRecent] = useState<RecentProject[]>([])
  const reload = useCallback(
    () =>
      window.openresearcher.invoke('project:recent').then(
        (list) => setRecent(list),
        () => setRecent([]),
      ),
    [],
  )
  useEffect(() => {
    if (enabled) void reload()
  }, [enabled, reload])
  return { recent, reload }
}
