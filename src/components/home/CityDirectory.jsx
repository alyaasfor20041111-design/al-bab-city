import { lazy, Suspense, useState } from 'react'
import { IconExternalLink, IconSearch } from '@tabler/icons-react'
import { categories, places, mapLink } from '../../data/places'
import SectionHeading from '../ui/SectionHeading'
import Framed from '../ui/Framed'
import LineIcon from '../ui/LineIcon'

const CityMap = lazy(() => import('../CityMap'))
const tagOf = Object.fromEntries(categories.map((c) => [c.id, c.tag]))
const countOf = (id) => (id === 'all' ? places.length : places.filter((p) => p.cat === id).length)

function Thumb({ place }) {
  if (place.image) return <img src={place.image} alt="" loading="lazy" className="size-14 shrink-0 rounded-t-full object-cover" />
  return (
    <span className="grid size-14 shrink-0 place-items-center rounded-t-full bg-forest-900 text-wheat-400">
      <LineIcon name={place.icon ?? place.cat} size={34} />
    </span>
  )
}

function CityDirectory() {
  const [active, setActive] = useState('all')
  const [query, setQuery] = useState('')
  const shown = places.filter((p) => (active === 'all' || p.cat === active) && (p.name + p.where).includes(query.trim()))

  return (
    <section aria-label="الخريطة والأماكن" className="bg-alt py-28">
      <div className="wrap">
        <SectionHeading eyebrow="دليل المدينة" title="الخريطة والأماكن" text="كل معالم المدينة وأسواقها ومطاعمها ومراكزها الصحية بمكان واحد، مع خريطة حية للمدينة." />

        <div role="tablist" aria-label="فلترة الأماكن" className="mt-12 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button key={c.id} type="button" role="tab" aria-selected={active === c.id} onClick={() => setActive(c.id)} className={`border px-5 py-2.5 transition ${active === c.id ? 'border-forest-500 bg-forest-500 text-wheat-100 dark:border-wheat-400 dark:bg-wheat-400 dark:text-forest-900' : 'border-wheat-400 bg-bg text-ink hover:bg-alt'}`}>
              {c.label} <span className="text-sm opacity-70">· {countOf(c.id)}</span>
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-6">
          <Framed className="flex min-w-0 flex-[1_1_380px] flex-col bg-bg p-2">
            <label className="flex items-center gap-3 border-b border-line px-4">
              <IconSearch size={20} className="text-wheat-600" />
              <span className="sr-only">ابحث بالقائمة</span>
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث باسم المكان أو المنطقة" className="h-14 flex-1 bg-transparent outline-none placeholder:text-mut" />
            </label>
            <ul className="max-h-[540px] flex-1 overflow-auto">
              {shown.map((p) => (
                <li key={p.id} className="flex items-center gap-4 border-b border-line px-4 py-3.5 transition hover:bg-alt">
                  <Thumb place={p} />
                  <div className="min-w-0 flex-1">
                    <span className="bg-wheat-400 px-2 py-0.5 text-xs text-forest-900">{tagOf[p.cat]}</span>
                    <p className="mt-1.5 font-bold">{p.name}</p>
                    <p className="truncate text-sm text-mut">{p.where}</p>
                  </div>
                  {!p.name.startsWith('[') && (
                    <a href={mapLink(p.name)} target="_blank" rel="noreferrer" aria-label={`${p.name} على الخريطة`} className="grid size-10 shrink-0 place-items-center border border-wheat-400 text-head transition hover:bg-wheat-400 hover:text-forest-900">
                      <IconExternalLink size={18} />
                    </a>
                  )}
                </li>
              ))}
              {!shown.length && <li className="px-4 py-10 text-center text-mut">ما في أماكن بهالاسم.</li>}
            </ul>
          </Framed>

          <Framed className="isolate z-0 min-h-[600px] min-w-0 flex-[1.6_1_520px] p-2">
            <div className="h-full min-h-[580px]">
              <Suspense fallback={<div className="grid h-full place-items-center bg-forest-900 text-wheat-100">جاري تحميل الخريطة…</div>}>
                <CityMap />
              </Suspense>
            </div>
          </Framed>
        </div>
      </div>
    </section>
  )
}

export default CityDirectory
