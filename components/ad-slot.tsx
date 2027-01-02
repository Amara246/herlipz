'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    atOptions?: {
      key: string
      format: string
      height: number
      width: number
      params: Record<string, unknown>
    }
  }
}

type AdSlotProps = {
  scriptKey: string
}

export function AdSlot({ scriptKey }: AdSlotProps) {
  const slotRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const slot = slotRef.current
    if (!slot) return

    window.atOptions = {
      key: scriptKey,
      format: 'iframe',
      height: 50,
      width: 320,
      params: {},
    }

    const script = document.createElement('script')
    script.src = `https://www.highrevenueformat.com/${scriptKey}/invoke.js`
    script.async = true
    slot.appendChild(script)

    return () => {
      script.remove()
      slot.replaceChildren()
    }
  }, [scriptKey])

  return <section ref={slotRef} className="ad-slot" aria-label="Sponsored" />
}
