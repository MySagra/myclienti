import { redirect } from 'next/navigation'

/** Error pages, one per kind of failure. */
export const ERROR_PAGES = {
  server: '/500',
  unavailable: '/503',
  tooManyRequests: '/429',
  order: '/order-error',
  emptyMenu: '/empty-menu',
} as const

/** Maps an HTTP status coming from the backend to the error page that explains it. */
export function errorPageForStatus(status: number): string {
  // 400/401/403 mean the API key was rejected: never tell the customer why, show the generic page
  if (status === 429) return ERROR_PAGES.tooManyRequests
  if (status === 502 || status === 503 || status === 504) return ERROR_PAGES.unavailable
  return ERROR_PAGES.server
}

/** Statuses the backend uses when the X-API-KEY is malformed, unknown, revoked or of the wrong type. */
export const API_KEY_REJECTED_STATUSES = [400, 401, 403]

/**
 * Server-only: returns API_URL and CLIENTI_API_KEY. Both are checked at startup
 * (instrumentation.ts), so a missing value here only logs and shows the generic error page.
 */
export function requireApiConfig(): { apiUrl: string; apiKey: string } {
  const apiUrl = process.env.API_URL
  const apiKey = process.env.CLIENTI_API_KEY
  if (!apiUrl || !apiKey) {
    console.error(`[config] Missing configuration: ${!apiUrl ? 'API_URL ' : ''}${!apiKey ? 'CLIENTI_API_KEY' : ''}`)
    redirect(ERROR_PAGES.server)
  }
  return { apiUrl, apiKey }
}

/**
 * Server-only: fetches a backend resource, redirecting to the right error page on failure.
 * Returns null on 404 so callers can treat it as "nothing there".
 */
export async function fetchApiOrRedirect(
  path: string,
  init: { tags: string[]; revalidate: number }
): Promise<Response | null> {
  const { apiUrl, apiKey } = requireApiConfig()
  let res: Response

  try {
    res = await fetch(`${apiUrl}${path}`, {
      next: { tags: init.tags, revalidate: init.revalidate },
      headers: { 'X-API-KEY': apiKey },
    })
  } catch (error) {
    console.error(`Backend unreachable (${path}):`, error)
    redirect(ERROR_PAGES.unavailable)
  }

  if (res.status === 404) return null
  if (!res.ok) {
    if ([401, 403].includes(res.status)) {
      console.error(`[config] CLIENTI_API_KEY rejected by the backend (${res.status}) on ${path}: check that the key exists and is not revoked`)
    } else {
      console.error(`Backend error ${res.status} (${path})`)
    }
    redirect(errorPageForStatus(res.status))
  }
  return res
}

/** True when the path is one of the error pages (they must never redirect elsewhere). */
export function isErrorPage(pathname: string | null): boolean {
  return pathname != null && (Object.values(ERROR_PAGES) as string[]).includes(pathname)
}
