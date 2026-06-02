'use client'
import { useEffect, useRef } from 'react'

interface AdSlotProps {
  slot: string
  format?: 'auto' | 'rectangle' | 'leaderboard' | 'banner'
  className?: string
  label?: boolean
}

// Production: replace with real AdSense publisher ID
const ADSENSE_CLIENT = 'ca-pub-XXXXXXXXXXXXXXXX'

export function AdSlot({ slot, format = 'auto', className = '', label = true }: AdSlotProps) {
  const adRef = useRef<HTMLModElement>(null)
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true
    try {
      // @ts-ignore
      if (typeof window !== 'undefined' && window.adsbygoogle) {
        // @ts-ignore
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      }
    } catch (e) {
      // AdSense not loaded in dev
    }
  }, [])

  // Dev placeholder — swap for real ins tag in production
  const isDev = process.env.NODE_ENV === 'development'

  if (isDev) {
    const heights: Record<string, string> = {
      auto: 'h-24',
      rectangle: 'h-64',
      leaderboard: 'h-24',
      banner: 'h-16',
    }
    return (
      <div className={`w-full ${className}`}>
        {label && (
          <p className="text-center text-[10px] text-[var(--text-muted)] mb-1 uppercase tracking-widest">
            إعلان
          </p>
        )}
        <div className={`ad-slot w-full rounded-xl ${heights[format]} text-xs text-[var(--text-muted)]`}>
          AdSense • {format} • slot: {slot}
        </div>
      </div>
    )
  }

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <p className="text-center text-[10px] text-[var(--text-muted)] mb-1 uppercase tracking-widest">
          إعلان
        </p>
      )}
      <ins
        ref={adRef}
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}

// Pre-configured ad units
export function HeroAd() {
  return <AdSlot slot="1234567890" format="leaderboard" className="my-4 max-w-4xl mx-auto" />
}

export function SidebarAd() {
  return <AdSlot slot="0987654321" format="rectangle" className="my-4" />
}

export function InFeedAd() {
  return <AdSlot slot="1122334455" format="auto" className="my-6 max-w-2xl mx-auto" label={false} />
}
