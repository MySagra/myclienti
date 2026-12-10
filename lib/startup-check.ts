import { API_KEY_REJECTED_STATUSES } from '@/lib/api-errors'

const CHECK_TIMEOUT_MS = 5000

function fail(message: string): never {
  console.error(`\n[startup] ✖ ${message}`)
  console.error('[startup] myclienti will not start. Fix the configuration in .env and restart.\n')
  process.exit(1)
}

/**
 * Checks the backend configuration before the server accepts requests.
 * Exits the process when API_URL or CLIENTI_API_KEY is missing, or when the backend
 * rejects the key. If the backend can't be reached the app still starts (it may come
 * up later), and the key is checked again on every request.
 */
export async function checkApiConfig(): Promise<void> {
  const apiUrl = process.env.API_URL
  const apiKey = process.env.CLIENTI_API_KEY

  if (!apiUrl) fail('API_URL is not set.')
  if (!apiKey) fail('CLIENTI_API_KEY is not set. Create a WEBAPP API key in the admin panel and put it in .env.')

  let res: Response
  try {
    // /v1/banners always requires authentication, so it tells us whether the key is accepted
    res = await fetch(`${apiUrl}/v1/banners`, {
      headers: { 'X-API-KEY': apiKey },
      cache: 'no-store',
      signal: AbortSignal.timeout(CHECK_TIMEOUT_MS),
    })
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error)
    console.warn(`[startup] ⚠ Backend not reachable at ${apiUrl} (${reason}): CLIENTI_API_KEY not verified, starting anyway.`)
    return
  }

  if (API_KEY_REJECTED_STATUSES.includes(res.status)) {
    const body = await res.json().catch(() => null)
    const detail = body?.message ? `: ${body.message}` : ''
    fail(`CLIENTI_API_KEY rejected by the backend (HTTP ${res.status}${detail}). Check that the key exists, is not revoked and is a WEBAPP key.`)
  }

  if (!res.ok) {
    console.warn(`[startup] ⚠ Backend answered HTTP ${res.status} while checking CLIENTI_API_KEY, starting anyway.`)
    return
  }

  console.log('[startup] ✔ CLIENTI_API_KEY accepted by the backend.')
}
