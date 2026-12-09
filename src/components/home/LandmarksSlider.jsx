import { useEffect, useRef, useState } from 'react'
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { landmarkTypes, landmarksOf } from '../../data/places'
import SectionHeading from '../ui/SectionHeading'
import FilterTabs from '../ui/FilterTabs'
import LandmarkCard from '../LandmarkCard'

function LandmarksSlider() {
  const [group, setGroup] = useState(landmarkTypes[0])
  const [position, setPosition] = useState({ first: 0, visible: 1 })
  const track = useRef(null)
  const shown = landmarksOf(group)

  const measure = () => {
    const el = track.current
    const card = el.firstElementChild
    if (!card) return
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap)
    setPosition({ first: Math.round(Math.abs(el.scrollLeft) / step), visible: Math.max(1, Math.round(el.clientWidth / step)) })
  }

  const move = (dir) => {
    const el = track.current
    const step = el.firstElementChild.offsetWidth + parseFloat(getComputedStyle(el).columnGap)
    el.scrollBy({ left: -dir * step, behavior: 'smooth' })
  }

  useEffect(() => {
    track.current.scrollTo({ left: 0 })
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [group])

  const atStart = position.first <= 0
  const atEnd = position.first + position.visible >= shown.length
  const progress = Math.min(1, (position.first + position.visible) / shown.length)

  return (
    <section aria-label="معالم المدينة" className="overflow-hidden bg-bg py-28">
      <div className="wrap">
        <SectionHeading eyebrow="المعالم" title="معالم المدينة" text="مساجد وأسواق ومواقع أثرية وحدائق، من البلدة القديمة لتل بطنان بشمال المدينة." />

        <div className="mt-12">
          <FilterTabs value={group} onChange={setGroup} />
        </div>

        <div
          ref={track}
          role="region"
          aria-roledescription="شريط معالم"
          aria-label={`${group}: ${shown.length} معالم`}
          tabIndex={0}
          onScroll={measure}
          onKeyDown={(e) => (e.key === 'ArrowLeft' ? move(1) : e.key === 'ArrowRight' && move(-1))}
          className="mt-16 grid snap-x snap-mandatory auto-cols-[82%] grid-flow-col gap-6 overflow-x-auto pt-4 pb-6 [scrollbar-width:none] outline-none sm:auto-cols-[calc((100%-1.5rem)/2)] lg:auto-cols-[calc((100%-3rem)/3)] xl:auto-cols-[calc((100%-4.5rem)/4)] [&::-webkit-scrollbar]:hidden"
        >
          {shown.map((item, i) => (
            <div key={`${group}-${item.id}`} className="rise snap-start" style={{ animationDelay: `${i * 90}ms` }}>
              <LandmarkCard item={item} />
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-6">
          <div className="flex gap-2">
            <button type="button" onClick={() => move(-1)} disabled={atStart} aria-label="المعالم السابقة" className="grid size-12 place-items-center border border-wheat-400 text-head transition hover:bg-wheat-400 hover:text-forest-900 disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-head">
              <IconChevronRight size={22} />
            </button>
            <button type="button" onClick={() => move(1)} disabled={atEnd} aria-label="المعالم التالية" className="grid size-12 place-items-center border border-wheat-400 text-head transition hover:bg-wheat-400 hover:text-forest-900 disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-head">
              <IconChevronLeft size={22} />
            </button>
          </div>
          <div className="h-0.5 flex-1 bg-line">
            <div className="h-full bg-wheat-400 transition-all duration-500" style={{ width: `${progress * 100}%` }} />
          </div>
          <p className="text-sm text-mut tabular-nums">
            {Math.min(position.first + position.visible, shown.length)} من {shown.length}
          </p>
        </div>
      </div>
    </section>
  )
}

export default LandmarksSlider
