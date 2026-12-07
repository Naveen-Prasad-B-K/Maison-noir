import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import './InitialLoader.css'

export default function InitialLoader() {
  const [isMounted, setIsMounted] = useState(true)
  const [isLeaving, setIsLeaving] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const leaveDelay = reducedMotion ? 160 : 360
    const unmountDelay = reducedMotion ? 200 : 850
    const leaveTimer = window.setTimeout(() => setIsLeaving(true), leaveDelay)
    const unmountTimer = window.setTimeout(() => setIsMounted(false), unmountDelay)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(unmountTimer)
    }
  }, [reducedMotion])

  if (!isMounted) return null

  return (
    <div className={`initial-loader${isLeaving ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="initial-loader-content">
        <span className="initial-loader-wordmark">MAISON NOIR</span>
        <span className="initial-loader-caption">THE ART OF FINE CHOCOLATE</span>
        <span className="initial-loader-indicator" />
      </div>
    </div>
  )
}
