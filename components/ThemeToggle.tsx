'use client'

import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') {
      setTheme(stored)
      return
    }
    setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  }, [])

  function flip() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* private mode: the choice does not persist */
    }
  }

  return (
    <button
      type="button"
      onClick={flip}
      aria-label={theme === 'dark' ? 'Use light colours' : 'Use dark colours'}
      className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-[var(--paper-hi)]"
    >
      <span className="relative block h-[18px] w-[18px] rounded-full border-2 border-current">
        <span className="absolute inset-0 rounded-full bg-current [clip-path:inset(0_50%_0_0)]" />
      </span>
    </button>
  )
}
