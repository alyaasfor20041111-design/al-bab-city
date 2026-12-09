import { useEffect, useState } from 'react'
import { IconArrowUp } from '@tabler/icons-react'

const RING = 2 * Math.PI * 22

function BackToTop() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setProgress(max > 0 ? scrollY / max : 0)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [])

  const visible = progress > 0.08
  const toTop = () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

  return (
    <button type="button" onClick={toTop} aria-label="الرجوع لأعلى الصفحة" tabIndex={visible ? 0 : -1} className={`fixed bottom-6 left-6 z-[900] grid size-14 place-items-center rounded-full bg-forest-900 text-wheat-400 shadow-lg transition duration-500 hover:bg-forest-500 ${visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}>
      <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
        <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
        <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray={RING} strokeDashoffset={RING * (1 - progress)} />
      </svg>
      <IconArrowUp size={22} />
    </button>
  )
}

export default BackToTop
