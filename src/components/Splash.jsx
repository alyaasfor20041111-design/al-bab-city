import { useEffect, useState } from 'react'
import eagle from '../assets/images/eagle.png'
import Rosette from './ui/Rosette'
import StarPattern from './ui/StarPattern'

const KEY = 'albab-splash'
const root = document.documentElement

function Splash() {
  const [stage, setStage] = useState(() => (root.classList.contains('splash') ? 'in' : 'done'))

  useEffect(() => {
    if (stage !== 'in') return
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      // private mode: the splash may show again next visit
    }
    const leave = () => setStage('out')
    const timer = setTimeout(leave, 3400)
    window.addEventListener('keydown', leave)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', leave)
    }
  }, [stage])

  useEffect(() => {
    if (stage === 'out') root.classList.remove('splash')
  }, [stage])

  if (stage === 'done') return null

  return (
    <div
      aria-hidden="true"
      onClick={() => setStage('out')}
      onAnimationEnd={(e) => e.target === e.currentTarget && stage === 'out' && setStage('done')}
      className={`fixed inset-0 isolate z-[1100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-forest-900 text-wheat-100 ${stage === 'out' ? 'splash-out' : ''}`}
    >
      <StarPattern opacity={0.16} />
      <span className="splash-frame absolute inset-4 border border-wheat-400/50 md:inset-6" />

      <span className="relative grid size-64 place-items-center md:size-72">
        <span className="splash-rosette absolute inset-0 text-wheat-400/25">
          <Rosette size={288} className="h-full w-full" />
        </span>
        <span className="splash-eagle block aspect-[640/487] w-36 bg-wheat-400 md:w-40" style={{ mask: `url(${eagle}) center / contain no-repeat` }} />
      </span>

      <p className="splash-place text-sm tracking-[4px] text-wheat-400">محافظة حلب · سوريا</p>
      <p className="splash-title mt-2 text-6xl font-bold md:text-7xl">
        مدينة <span className="text-wheat-400">الباب</span>
      </p>
      <span className="splash-line mt-6 flex items-center gap-4 text-wheat-400">
        <i className="h-px w-16 bg-current md:w-24" />
        <i className="size-1.5 rotate-45 bg-current" />
        <i className="h-px w-16 bg-current md:w-24" />
      </span>
    </div>
  )
}

export default Splash
