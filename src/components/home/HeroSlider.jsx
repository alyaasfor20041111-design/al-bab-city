import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { IconChevronLeft, IconChevronRight, IconPlayerPause, IconPlayerPlay } from '@tabler/icons-react'
import { slides } from '../../data/slides'
import Ornament from '../ui/Ornament'

const SLIDE_MS = 6500
const pad = (n) => String(n).padStart(2, '0')

function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)

  const go = (step) => setCurrent((i) => (i + step + slides.length) % slides.length)

  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => go(1), SLIDE_MS)
    return () => clearTimeout(timer)
  }, [current, paused])

  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) go(dx > 0 ? 1 : -1)
  }

  return (
    <section aria-roledescription="عرض شرائح" aria-label="صور من مدينة الباب" onTouchStart={(e) => (touchX.current = e.touches[0].clientX)} onTouchEnd={onTouchEnd} className="relative isolate flex min-h-[calc(100svh-150px)] items-center overflow-hidden bg-forest-900 text-wheat-100" style={{ '--slide-ms': `${SLIDE_MS}ms` }}>
      {slides.map((slide, i) => (
        <div key={slide.image} aria-hidden={i !== current} className={`absolute inset-0 -z-20 transition-opacity duration-[1400ms] ease-in-out ${i === current ? 'opacity-100' : 'opacity-0'}`}>
          <img src={slide.image} alt="" className={`h-full w-full object-cover ${i === current ? 'kenburns' : ''}`} />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-l from-forest-900/95 via-forest-900/70 to-forest-900/20" />
      <div aria-hidden="true" className="absolute inset-4 border border-wheat-400/50 md:inset-6" />

      <div className="wrap w-full pt-20 pb-48 md:py-24">
        <div className="max-w-xl">
          <p className="rise text-sm tracking-[4px] text-wheat-400">ريف حلب الشمالي · سوريا</p>
          <h1 className="rise mt-4 text-7xl leading-[1.05] font-bold [animation-delay:150ms] md:text-[112px]">
            مدينة
            <br />
            <span className="text-wheat-400">الباب</span>
          </h1>
          <Ornament className="rise my-7 justify-start [animation-delay:300ms]" />
          <p className="rise text-xl leading-[1.9] font-light [animation-delay:450ms]">ذكرها ياقوت الحموي باسم «باب بُزاعة»، وهي اليوم من أكبر مدن ريف حلب وأقدمها.</p>
          <div className="rise mt-9 flex flex-wrap gap-3 [animation-delay:600ms]">
            <Link to="/landmarks" className="bg-wheat-400 px-8 py-4 font-medium text-forest-900 transition hover:bg-wheat-100">
              اكتشف المعالم
            </Link>
            <Link to="/directory" className="border border-wheat-400 px-8 py-4 text-wheat-400 transition hover:bg-wheat-400 hover:text-forest-900">
              دليل المدينة
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-8 md:bottom-12">
        <div className="wrap flex flex-wrap items-end justify-between gap-6">
          <p aria-live="polite" className="flex items-center gap-4">
            <span className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold text-wheat-400">{pad(current + 1)}</span>
              <span className="text-sm text-wheat-100/70">من {pad(slides.length)}</span>
            </span>
            <span key={current} className="rise border-s-2 border-wheat-400 ps-3 text-lg">
              {slides[current].caption}
            </span>
          </p>

          <div className="flex items-center gap-5">
            <div className="hidden gap-2 sm:flex">
              {slides.map((slide, i) => (
                <button key={slide.image} type="button" onClick={() => setCurrent(i)} aria-label={`الصورة ${i + 1}: ${slide.caption}`} aria-current={i === current} className="h-6 w-9 py-2.5">
                  <span className="block h-0.5 overflow-hidden bg-wheat-100/30">
                    {i === current && <span key={current} className={`block h-full bg-wheat-400 ${paused ? '' : 'fill-bar'}`} />}
                  </span>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="الصورة السابقة" className="grid size-11 place-items-center border border-wheat-400/60 transition hover:border-wheat-400 hover:bg-wheat-400 hover:text-forest-900">
                <IconChevronRight size={20} />
              </button>
              <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'تشغيل' : 'إيقاف مؤقت'} className="grid size-11 place-items-center border border-wheat-400/60 transition hover:border-wheat-400 hover:bg-wheat-400 hover:text-forest-900">
                {paused ? <IconPlayerPlay size={18} /> : <IconPlayerPause size={18} />}
              </button>
              <button type="button" onClick={() => go(1)} aria-label="الصورة التالية" className="grid size-11 place-items-center border border-wheat-400/60 transition hover:border-wheat-400 hover:bg-wheat-400 hover:text-forest-900">
                <IconChevronLeft size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSlider
