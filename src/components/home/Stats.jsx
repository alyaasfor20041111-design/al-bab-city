import { IconFlag, IconMountain, IconRoute, IconUsers } from '@tabler/icons-react'
import { facts } from '../../data/places'
import { useCountUp } from '../../hooks/useCountUp'
import StarPattern from '../ui/StarPattern'
import Ornament from '../ui/Ornament'

const icons = { route: IconRoute, flag: IconFlag, users: IconUsers, mountain: IconMountain }

function Stat({ fact, index }) {
  const [ref, value] = useCountUp(fact.value)
  const Icon = icons[fact.icon]
  const done = value === fact.value

  return (
    <div ref={ref} className="group relative flex flex-col items-center px-3 py-10 text-center sm:px-6 sm:py-12 not-last:border-wheat-400/25 max-md:even:border-s md:not-last:border-e max-md:[&:nth-child(-n+2)]:border-b">
      <span className="grid size-16 rotate-45 place-items-center border border-wheat-400 transition duration-500 group-hover:bg-wheat-400">
        <Icon size={26} stroke={1.5} className="-rotate-45 text-wheat-400 transition duration-500 group-hover:text-forest-900" />
      </span>
      <p className="mt-8 flex flex-col items-center gap-1 text-wheat-400 sm:flex-row sm:items-baseline sm:gap-2">
        <span className="text-4xl font-bold tabular-nums sm:text-5xl lg:text-6xl">{value.toLocaleString('en-US')}</span>
        <span className="text-xl">{fact.unit}</span>
      </p>
      <span aria-hidden="true" className="mt-4 h-px bg-wheat-400 transition-all duration-1000" style={{ width: done ? '64px' : '0', transitionDelay: `${index * 120}ms` }} />
      <h3 className="mt-4 text-xl font-bold text-wheat-100">{fact.label}</h3>
      <p className="mt-1.5 text-sm text-wheat-100/70">{fact.note}</p>
    </div>
  )
}

function Stats() {
  return (
    <section aria-label="أرقام عن المدينة" className="relative isolate overflow-hidden border-y-[3px] border-double border-wheat-400 bg-forest-900">
      <StarPattern opacity={0.1} />
      <div className="wrap py-16">
        <div className="flex flex-col items-center text-center">
          <p className="text-sm tracking-[4px] text-wheat-400">الباب بالأرقام</p>
          <Ornament className="mt-4" />
        </div>
        <div className="mt-8 grid grid-cols-2 border border-wheat-400/25 md:grid-cols-4">
          {facts.map((fact, i) => (
            <Stat key={fact.label} fact={fact} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
