import { useCallback, useEffect, useState } from 'react'
import {
  mapFenceEvents,
  mapGuards,
  mapPosts,
  mapQueue,
  mapSitrep,
  mapVisitors,
  mapWeighReadings,
} from '../api/mappers'
import { liveApi } from '../api/services'
import {
  dutyPosts as samplePosts,
  fenceSectors as sampleFence,
  guardAudits as sampleGuards,
  initialAtcQueue,
  initialSitreps,
  initialVisitors,
  initialWeighReadings,
  type AtcTruck,
  type DepartmentSitrep,
  type DutyPost,
  type FenceSector,
  type GuardVendorAudit,
  type VisitorRecord,
  type WeighReading,
} from '../data'
import type { SiteId } from '../types'

export interface OpsData {
  live: boolean
  sitreps: DepartmentSitrep[]
  queue: AtcTruck[]
  readings: WeighReading[]
  visitors: VisitorRecord[]
  guards: GuardVendorAudit[]
  posts: DutyPost[]
  fence: FenceSector[]
  refresh: () => Promise<void>
}

export function useOpsData(token: string | null, siteId: SiteId): OpsData {
  const [live, setLive] = useState(false)
  const [sitreps, setSitreps] = useState<DepartmentSitrep[]>(initialSitreps)
  const [queue, setQueue] = useState<AtcTruck[]>(initialAtcQueue)
  const [readings, setReadings] = useState<WeighReading[]>(initialWeighReadings)
  const [visitors, setVisitors] = useState<VisitorRecord[]>(initialVisitors)
  const [guards, setGuards] = useState<GuardVendorAudit[]>(sampleGuards)
  const [posts, setPosts] = useState<DutyPost[]>(samplePosts)
  const [fence, setFence] = useState<FenceSector[]>(sampleFence)

  const refresh = useCallback(async () => {
    if (!token) {
      setLive(false)
      return
    }
    try {
      const [sitrepRaw, queueRaw, weighRaw, bookingsRaw, overstayRaw, guardsRaw, postsRaw, fenceRaw] =
        await Promise.all([
          liveApi.sitrep(token).catch(() => null),
          liveApi.queue(token, siteId).catch(() => null),
          liveApi.weighbridge(token).catch(() => null),
          liveApi.bookings(token).catch(() => null),
          liveApi.overstays(token).catch(() => null),
          liveApi.guards(token).catch(() => null),
          liveApi.posts(token).catch(() => null),
          liveApi.fenceEvents(token).catch(() => null),
        ])

      const nextSitreps = sitrepRaw ? mapSitrep(sitrepRaw) : []
      const nextQueue = queueRaw ? mapQueue(queueRaw) : []
      const nextReadings = weighRaw ? mapWeighReadings(weighRaw) : []
      const nextVisitors = bookingsRaw ? mapVisitors(bookingsRaw, overstayRaw) : []
      const nextGuards = guardsRaw ? mapGuards(guardsRaw) : []
      const nextPosts = postsRaw ? mapPosts(postsRaw, guardsRaw) : []
      const nextFence = fenceRaw ? mapFenceEvents(fenceRaw) : []

      if (nextSitreps.length) setSitreps(nextSitreps)
      if (nextQueue.length) setQueue(nextQueue)
      if (nextReadings.length) setReadings(nextReadings)
      if (nextVisitors.length) setVisitors(nextVisitors)
      if (nextGuards.length) setGuards(nextGuards)
      if (nextPosts.length) setPosts(nextPosts)
      setFence(nextFence.length ? nextFence : sampleFence)

      setLive(Boolean(sitrepRaw || queueRaw || weighRaw || bookingsRaw || guardsRaw))
    } catch {
      setLive(false)
    }
  }, [token, siteId])

  useEffect(() => {
    void refresh()
    const id = window.setInterval(() => {
      void refresh()
    }, 30000)
    return () => window.clearInterval(id)
  }, [refresh])

  return { live, sitreps, queue, readings, visitors, guards, posts, fence, refresh }
}
