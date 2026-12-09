import { useEffect, useState } from 'react'

const system = matchMedia('(prefers-color-scheme: dark)')

function savedTheme() {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    const follow = (e) => !savedTheme() && setDark(e.matches)
    system.addEventListener('change', follow)
    return () => system.removeEventListener('change', follow)
  }, [])

  const toggle = () =>
    setDark((d) => {
      try {
        localStorage.setItem('theme', d ? 'light' : 'dark')
      } catch {}
      return !d
    })

  return [dark, toggle]
}
