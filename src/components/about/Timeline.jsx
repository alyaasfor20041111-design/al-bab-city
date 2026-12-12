import { timeline } from '../../data/about'
import { useInView } from '../../hooks/useInView'
import SectionHeading from '../ui/SectionHeading'

function Era({ era }) {
  return (
    <div className="border border-wheat-400 p-1.5">
      <div className="border border-line bg-card p-7">
        <p className="text-sm text-eye">{era.period}</p>
        <h3 className="mt-1.5 text-2xl font-bold text-head">{era.title}</h3>
        <p className="mt-2 leading-[1.8] text-mut">{era.text}</p>
      </div>
    </div>
  )
}

function Step({ era, index }) {
  const [ref, shown] = useInView(0.4)
  const start = index % 2 === 0
  return (
    <li ref={ref} className="relative grid grid-cols-[56px_1fr] items-center gap-5 md:grid-cols-[1fr_56px_1fr] md:gap-8">
      <div className={`hidden md:block ${shown ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'} transition duration-1000`}>{start && <Era era={era} />}</div>
      <span className={`relative grid size-14 rotate-45 place-items-center border border-wheat-400 bg-alt transition duration-700 ${shown ? 'scale-100' : 'scale-0'}`}>
        <span className="-rotate-45 text-xl font-bold text-wheat-600 dark:text-wheat-400">{index + 1}</span>
      </span>
      <div className={`transition duration-1000 ${shown ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
        <div className="md:hidden">
          <Era era={era} />
        </div>
        <div className="hidden md:block">{!start && <Era era={era} />}</div>
      </div>
    </li>
  )
}

function Timeline() {
  return (
    <section id="history" className="scroll-mt-40 overflow-x-clip bg-alt py-28">
      <div className="wrap max-w-5xl">
        <SectionHeading eyebrow="التاريخ" title="محطات من تاريخ المدينة" text="من التل الأثري بشمالها، للسوق المسقوف بقلب بلدتها القديمة." />
        <ol className="relative mt-16 flex flex-col gap-8 before:absolute before:inset-y-0 before:start-7 before:w-px before:bg-wheat-400 md:before:start-1/2">
          {timeline.map((era, i) => (
            <Step key={era.title} era={era} index={i} />
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Timeline
