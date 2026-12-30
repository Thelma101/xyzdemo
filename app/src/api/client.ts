import type { SiteId } from '../types'

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'https://full-security-system.onrender.com/api/v1'

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly body?: unknown
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  siteId?: SiteId
  token?: string | null
  body?: unknown
}

function readErrorMessage(status: number, path: string, parsed: unknown): string {
  if (parsed && typeof parsed === 'object' && 'error' in parsed) {
    const err = String((parsed as { error: unknown }).error)
    if (err === 'INVALID_CREDENTIALS') return 'Incorrect email or password.'
    if (err === 'TOO_MANY_ATTEMPTS') return 'Too many attempts. Try again in 10 minutes.'
    if (err === 'AUTH_REQUIRED') return 'Please sign in again.'
    return err
  }
  return `API ${status} on ${path}`
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { siteId, token, body, headers, ...rest } = options
  const res = await fetch(`${BASE_URL}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(siteId ? { 'X-Site-Id': siteId } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    let parsed: unknown
    try {
      parsed = await res.json()
    } catch {
      parsed = await res.text()
    }
    throw new ApiError(res.status, readErrorMessage(res.status, path, parsed), parsed)
  }

  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}
