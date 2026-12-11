import { useEffect, useRef, useState } from 'react'
import { Building2, Check, ChevronDown, MapPin } from 'lucide-react'
import { sites, type Site } from '../data'
import type { SiteId } from '../types'

interface Props {
  siteId: SiteId
  onChange: (site: SiteId) => void
}

export default function SiteSwitcher({ siteId, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const current: Site = sites.find((s) => s.id === siteId) ?? sites[0]

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="site-menu" ref={containerRef}>
      <button
        type="button"
        className={`site-trigger ${open ? 'open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Building2 size={15} className="site-trigger-icon" />
        <span className="site-trigger-text">
          <strong>{current.name}</strong>
        </span>
        <ChevronDown size={14} className={`site-chevron ${open ? 'open' : ''}`} />
      </button>

      {open && (
        <div className="site-popover" role="listbox" aria-label="Select facility site">
          <div className="site-popover-head">Switch Facility Location</div>
          {sites.map((s) => {
            const active = s.id === siteId
            return (
              <button
                key={s.id}
                type="button"
                role="option"
                aria-selected={active}
                className={`site-option ${active ? 'active' : ''}`}
                onClick={() => {
                  onChange(s.id as SiteId)
                  setOpen(false)
                }}
              >
                <MapPin size={14} className="site-option-icon" />
                <span className="site-option-body">
                  <strong>{s.name}</strong>
                  <span>{s.type}</span>
                </span>
                {active && <Check size={15} className="site-option-check" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
