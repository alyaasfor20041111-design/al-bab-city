import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useHashTarget() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (!hash) return
    let el
    const show = setTimeout(() => {
      el = document.querySelector(`[data-target="${CSS.escape(decodeURIComponent(hash.slice(1)))}"]`)
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el?.classList.add('flash')
    }, 80)
    const hide = setTimeout(() => el?.classList.remove('flash'), 2600)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
      el?.classList.remove('flash')
    }
  }, [hash, key])

  return hash
}
