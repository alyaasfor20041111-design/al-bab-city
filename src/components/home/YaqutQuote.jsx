import { useInView } from '../../hooks/useInView'
import Rosette from '../ui/Rosette'
import Ornament from '../ui/Ornament'
import StarPattern from '../ui/StarPattern'

const quote = 'الباب: بُليدة في طرف وادي بُطنان من أعمال حلب، وتُعرف بباب بُزاعة'
const words = quote.split(' ')

function ArchFrame({ shown }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 720" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full text-wheat-400">
      <path pathLength="1" data-shown={shown} className="draw" d="M4 716V300A296 296 0 0 1 596 300V716Z" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path pathLength="1" data-shown={shown} className="draw [transition-delay:400ms]" d="M22 698V304A278 278 0 0 1 578 304V698Z" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

function YaqutQuote() {
  const [ref, shown] = useInView()

  return (
    <section ref={ref} aria-label="من معجم البلدان" className="relative isolate overflow-hidden bg-alt py-28 dark:bg-charcoal-900">
      <StarPattern opacity={0.1} />
      <div aria-hidden="true" className="glow absolute top-1/2 left-1/2 -z-10 size-[640px] -translate-1/2 rounded-full bg-wheat-400/25 blur-3xl dark:bg-forest-500/60" />

      <div className="wrap flex flex-col items-center">
        <p className={`text-sm tracking-[4px] text-eye transition duration-700 ${shown ? 'opacity-100' : 'translate-y-3 opacity-0'}`}>من معجم البلدان</p>

        <figure className="relative mt-10 flex w-full max-w-2xl flex-col items-center px-8 pt-40 pb-16 text-center sm:px-16 md:pt-48">
          <ArchFrame shown={shown} />

          <div className={`absolute top-14 left-1/2 -translate-x-1/2 transition duration-1000 delay-700 md:top-20 ${shown ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
            <div className="spin-slow">
              <Rosette size={72} />
            </div>
          </div>

          <blockquote className="text-3xl leading-[1.9] font-bold text-head md:text-[42px]">
            {words.map((word, i) => (
              <span key={i} className={`inline-block ${shown ? 'word-in' : 'opacity-0'}`} style={{ animationDelay: `${900 + i * 110}ms` }}>
                {i === 0 && <span className="text-wheat-400">«</span>}
                {word}
                {i === words.length - 1 ? <span className="text-wheat-400">»</span> : '\u00a0'}
              </span>
            ))}
          </blockquote>

          <div className={`transition duration-1000 ${shown ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${1100 + words.length * 110}ms` }}>
            <Ornament className="mt-8" />
            <figcaption className="mt-6">
              <span className="block text-xl font-bold text-head">ياقوت الحموي</span>
              <span className="mt-1 block text-mut">معجم البلدان · القرن السابع الهجري</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  )
}

export default YaqutQuote
