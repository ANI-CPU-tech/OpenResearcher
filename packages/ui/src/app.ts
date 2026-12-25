import type { IpcInvoke, ModuleId, OpenResearcherApi } from '@openresearcher/contracts'

declare global {
  interface Window {
    /** Put there by the app's preload. Use the helpers of `@openresearcher/ui` instead where you can. */
    openresearcher: OpenResearcherApi
  }
}

/** Sends a request to the app. Rejects with a plain message if it fails. */
export function invoke<K extends keyof IpcInvoke>(
  channel: K,
  ...args: Parameters<IpcInvoke[K]>
): ReturnType<IpcInvoke[K]> {
  return window.openresearcher.invoke(channel, ...args)
}

/** Calls a query of a feature module once, for example to save something from a form. */
export async function featureCall<T>(module: ModuleId, name: string, input?: unknown): Promise<T> {
  return (await window.openresearcher.invoke('feature:call', { module, name, input })) as T
}
