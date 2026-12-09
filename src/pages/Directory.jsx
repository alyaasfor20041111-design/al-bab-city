import { useState } from 'react'
import { IconExternalLink, IconLayoutGrid, IconMapPin, IconPhone, IconSearch } from '@tabler/icons-react'
import { categories, placesOf, tagOf, mapLink } from '../data/places'
import { normalize } from '../data/search'
import mainStreet from '../assets/images/main-street.jpg'
import PageBanner from '../components/ui/PageBanner'
import PageNav from '../components/ui/PageNav'
import SectionHeading from '../components/ui/SectionHeading'
import LineIcon from '../components/ui/LineIcon'
import Sources from '../components/ui/Sources'
import PlaceThumb from '../components/PlaceThumb'
import MapFrame from '../components/MapFrame'
import { count } from '../utils/count'

const sections = [
  { id: 'places', label: 'الأماكن' },
  { id: 'sources', label: 'المصادر' },
]

const icons = { land: 'dome', market: 'souq', food: 'food', health: 'health' }
const sourceIds = ['wiki', 'discover', 'sy24', 'enab-hal', 'enab-mosque', 'aksalser', 'alameen', 'who', 'uossm', 'lokman', 'guru']

function CategoryTile({ category, active, onSelect }) {
  return (
    <button type="button" aria-pressed={active} onClick={onSelect} className={`group flex flex-col items-center border p-2 transition duration-500 first:col-span-2 md:first:col-span-1 ${active ? 'border-wheat-400 bg-forest-900 text-wheat-100' : 'border-wheat-400 bg-card text-head hover:-translate-y-1'}`}>
      <span className={`flex w-full flex-col items-center border px-4 py-6 ${active ? 'border-wheat-400/30' : 'border-line'}`}>
        <span className={active ? 'text-wheat-400' : 'text-wheat-600 dark:text-wheat-400'}>
          {icons[category.id] ? <LineIcon name={icons[category.id]} size={56} /> : <IconLayoutGrid size={44} stroke={1.2} className="my-1.5" />}
        </span>
        <span className="mt-3 text-xl font-bold">{category.label}</span>
        <span className={`mt-1 text-sm tabular-nums ${active ? 'text-wheat-400' : 'text-mut'}`}>{count(placesOf(category.id).length, ['مكانين', 'أماكن', 'مكان'])}</span>
      </span>
    </button>
  )
}

function PlaceItem({ place, index }) {
  return (
    <li className="rise flex gap-4 border-b border-line p-5 transition hover:bg-alt" style={{ animationDelay: `${index * 60}ms` }}>
      <PlaceThumb place={place} size="size-16" />
      <div className="min-w-0 flex-1">
        <span className="bg-wheat-400 px-2 py-0.5 text-xs text-forest-900">{tagOf[place.cat]}</span>
        <h3 className="mt-2 text-xl font-bold text-head">{place.name}</h3>
        <p className="mt-1 flex items-start gap-1.5 text-sm text-mut">
          <IconMapPin size={16} className="mt-0.5 shrink-0 text-wheat-600 dark:text-wheat-400" />
          {place.where}
        </p>
        {place.text && <p className="mt-2 leading-[1.8] text-ink">{place.text}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={mapLink(place.name)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 border border-wheat-400 px-3.5 py-1.5 text-sm text-head transition hover:bg-wheat-400 hover:text-forest-900">
            <IconExternalLink size={15} />
            Google Maps
          </a>
          {place.phone && (
            <a href={`tel:${place.phone}`} dir="ltr" className="inline-flex items-center gap-1.5 border border-wheat-400 px-3.5 py-1.5 text-sm text-head transition hover:bg-wheat-400 hover:text-forest-900">
              <IconPhone size={15} />
              {place.phone}
            </a>
          )}
        </div>
      </div>
    </li>
  )
}

function Directory() {
  const [active, setActive] = useState('all')
  const [query, setQuery] = useState('')
  const shown = placesOf(active).filter((p) => normalize(`${p.name} ${p.where} ${p.text ?? ''}`).includes(normalize(query.trim())))

  return (
    <>
      <title>دليل المدينة — مدينة الباب</title>
      <PageBanner image={mainStreet} alt="شارع من شوارع مدينة الباب" eyebrow="دليل المدينة" title="دليل الباب" text="المعالم والأسواق والمطاعم والمراكز الصحية بمكان واحد، مع الخريطة." crumbs={[{ label: 'الرئيسية', to: '/' }, { label: 'دليل المدينة' }]} />
      <PageNav items={sections} />

      <section id="places" className="wrap scroll-mt-40 py-28">
        <SectionHeading eyebrow="الأقسام" title="شو بدك تلاقي؟" text="اختاري القسم أو ابحثي بالاسم، وكل مكان إله زر بيفتحه على Google Maps." />

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => (
            <CategoryTile key={c.id} category={c} active={active === c.id} onSelect={() => setActive(c.id)} />
          ))}
        </div>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="border border-wheat-400 bg-card p-2">
            <label className="flex items-center gap-3 border border-line px-4">
              <IconSearch size={20} className="text-wheat-600 dark:text-wheat-400" />
              <span className="sr-only">ابحث بالدليل</span>
              <input type="text" enterKeyHint="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث باسم المكان أو العنوان" className="h-14 flex-1 bg-transparent outline-none placeholder:text-mut" />
            </label>
            <p aria-live="polite" className="px-5 pt-4 pb-1 text-sm text-mut">
              {shown.length} من {placesOf(active).length}
            </p>
            <ul key={active}>
              {shown.map((p, i) => (
                <PlaceItem key={p.id} place={p} index={i} />
              ))}
              {!shown.length && <li className="px-4 py-12 text-center text-mut">ما في أماكن بهالاسم.</li>}
            </ul>
          </div>
          <MapFrame className="lg:sticky lg:top-40" />
        </div>
      </section>

      <Sources ids={sourceIds} text="معلومات الأماكن من هالمصادر. ووصف الجوامع والحدائق اللي إلها صور مأخوذ من صورها." />
    </>
  )
}

export default Directory
