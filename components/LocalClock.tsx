'use client'

import { useEffect, useState } from 'react'

export default function LocalClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' })
    const sync = () => setTime(format.format(new Date()))
    sync()
    const id = setInterval(sync, 1000)
    return () => clearInterval(id)
  }, [])
  return time ? <svg viewBox="0 0 310 103" className="time">
    <defs>
      <pattern id="led" width="9" height="9" patternUnits="userSpaceOnUse">
        <circle cx="4.5" cy="4.5" r="3.65" fill="#ffdf71"/>
      </pattern>
    </defs>
    <rect width="310" height="103" fill="#18161b" rx="9"/>
    <text x="6" y="90" fill="url(#led)" fontFamily="monospace" fontWeight="bold" fontSize="108" textLength="298" lengthAdjust="spacingAndGlyphs">{time}</text>
  </svg> : null
}
