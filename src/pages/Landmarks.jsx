import { useState } from 'react'
import { IconMapPin } from '@tabler/icons-react'
import { landmarkTypes, landmarksOf, mapLink } from '../data/places'
import { oldTown, outskirts } from '../data/landmarkStories'
import fatimaMosque from '../assets/images/fatima-mosque.jpg'
import PageBanner from '../components/ui/PageBanner'
import PageNav from '../components/ui/PageNav'
import SectionHeading from '../components/ui/SectionHeading'
import FilterTabs from '../components/ui/FilterTabs'
import StarPattern from '../components/ui/StarPattern'
import Framed from '../components/ui/Framed'
import LineIcon from '../components/ui/LineIcon'
import Rosette from '../components/ui/Rosette'
import Reveal from '../components/ui/Reveal'
import Sources from '../components/ui/Sources'
import LandmarkCard from '../components/LandmarkCard'

const countLabel = (n) => (n === 2 ? 'معلمين' : n <= 10 ? `${n} معالم` : `${n} معلم`)

const sections = [
  { id: 'all', label: 'كل المعالم' },
  { id: 'old-town', label: 'البلدة القديمة' },
  { id: 'outskirts', label: 'آثار وطبيعة' },
  { id: 'sources', label: 'المصادر' },
]

function Landmarks() {
  const [group, setGroup] = useState(landmarkTypes[0])
  const shown = landmarksOf(group)

  return (
    <>
      <title>المعالم — مدينة الباب</title>
      <PageBanner image={fatimaMosque} alt="واجهة جامع السيدة فاطمة الزهراء" eyebrow="المعالم" title="معالم الباب" text="مساجد وأسواق ومواقع أثرية وحدائق، من البلدة القديمة لتل بطنان بشمال المدينة." crumbs={[{ label: 'الرئيسية', to: '/' }, { label: 'المعالم' }]} />
      <PageNav items={sections} />

      <section id="all" className="wrap scroll-mt-40 py-28">
        <SectionHeading eyebrow="الدليل" title="كل المعالم" text="اختاري النوع، وكل معلم إله زر بيفتح مكانه على الخريطة." />
        <div className="mt-12">
          <FilterTabs value={group} onChange={setGroup} />
        </div>
        <p aria-live="polite" className="mt-6 text-center text-sm text-mut">
          {countLabel(shown.length)}
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((item, i) => (
            <li key={`${group}-${item.id}`} className="rise" style={{ animationDelay: `${i * 80}ms` }}>
              <LandmarkCard item={item}>
                <div className="mt-auto pt-5">
                  <a href={mapLink(item.name)} target="_blank" rel="noreferrer" aria-label={`${item.name} على الخريطة`} className="inline-flex items-center gap-1.5 border border-wheat-400 px-4 py-2 text-sm text-head transition hover:bg-wheat-400 hover:text-forest-900">
                    <IconMapPin size={16} />
                    على الخريطة
                  </a>
                </div>
              </LandmarkCard>
            </li>
          ))}
        </ul>
      </section>

      <section id="old-town" className="relative isolate scroll-mt-40 overflow-hidden border-y-[3px] border-double border-wheat-400 bg-forest-900 py-28 text-wheat-100">
        <StarPattern opacity={0.08} />
        <div className="wrap">
          <SectionHeading onDark eyebrow="البلدة القديمة" title="قلب الباب القديم" text="حارة العشرة والتجارة والمصاري، وفيها الجامع الكبير والسوق المسقوف." />
          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {oldTown.map((place, i) => (
              <Reveal key={place.name} delay={i * 150}>
                <Framed className="h-full bg-forest-900">
                  <div className="flex h-full flex-col items-center gap-8 border border-wheat-400/25 p-8 sm:flex-row sm:items-start md:p-10">
                    <span className="shrink-0 text-wheat-400">
                      <LineIcon name={place.icon} size={110} />
                    </span>
                    <div>
                      <h3 className="text-center text-3xl font-bold sm:text-start">{place.name}</h3>
                      <ul className="mt-5 space-y-3">
                        {place.facts.map((fact) => (
                          <li key={fact} className="flex gap-3 leading-[1.8] text-wheat-100/85">
                            <span className="mt-2.5 size-2 shrink-0 rotate-45 bg-wheat-400" />
                            {fact}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Framed>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="outskirts" className="wrap scroll-mt-40 py-28">
        <SectionHeading eyebrow="آثار وطبيعة" title="حول المدينة" text="تل وطريق أثري بالشمال، وجبل بالغرب المدينة على سفحه." />
        <ol className="mt-16 grid gap-6 md:grid-cols-3">
          {outskirts.map((place, i) => (
            <Reveal as="li" key={place.name} delay={i * 150} className="group border border-wheat-400 bg-card p-2">
              <div className="flex h-full flex-col border border-line p-7">
                <div className="flex items-center justify-between">
                  <span className="text-5xl font-bold text-wheat-400/60 tabular-nums">0{i + 1}</span>
                  <span className="text-wheat-600 transition duration-700 group-hover:-translate-y-1 dark:text-wheat-400">
                    <LineIcon name={place.icon} size={72} />
                  </span>
                </div>
                <div className="my-6 flex items-center gap-3">
                  <span className="h-px flex-1 bg-wheat-400/60" />
                  <Rosette size={18} />
                  <span className="h-px flex-1 bg-wheat-400/60" />
                </div>
                <p className="text-sm tracking-[2px] text-eye">{place.where}</p>
                <h3 className="mt-1.5 text-2xl font-bold text-head">{place.name}</h3>
                <p className="mt-2 leading-[1.8] text-mut">{place.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <Sources ids={['discover', 'wiki', 'sy24', 'enab-hal', 'enab-mosque']} text="معلومات المعالم من هالمصادر. ووصف الجوامع والحدائق اللي إلها صور مأخوذ من صورها، والجامعين اللي لسا ما عرفنا اسمهن ما حطيناهن." />
    </>
  )
}

export default Landmarks
