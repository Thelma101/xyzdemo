import { useEffect, useState } from 'react'
import type { FenceTripEvent, SiteId, SitrepState } from '../types'

export type RealtimeMessage =
  | { type: 'SITREP_UPDATED'; data: SitrepState }
  | { type: 'FENCE_TRIPPED'; data: FenceTripEvent }

export function useSitrepSocket(siteId: SiteId, onMessage?: (msg: RealtimeMessage) => void) {
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const wsBase = import.meta.env.VITE_WS_URL
    if (!wsBase) return

    let active = true
    const ws = new WebSocket(`${wsBase}?siteId=${siteId}`)

    ws.onopen = () => {
      if (active) setConnected(true)
    }
    ws.onclose = () => {
      if (active) setConnected(false)
    }
    ws.onmessage = (evt) => {
      try {
        const parsed = JSON.parse(String(evt.data)) as RealtimeMessage
        onMessage?.(parsed)
      } catch {
        // Ignore malformed frames
      }
    }

    return () => {
      active = false
      ws.close()
    }
  }, [siteId, onMessage])

  return { connected }
}
