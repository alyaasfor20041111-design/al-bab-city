import { IconDroplet, IconHammer, IconMapPin, IconMountain, IconPlant2, IconTrees, IconUsers, IconMilk } from '@tabler/icons-react'
import { geography, economy, districts } from '../data/about'
import cityPanorama from '../assets/images/city-panorama.jpg'
import goldDomeMosque from '../assets/images/gold-dome-mosque.jpg'
import PageBanner from '../components/ui/PageBanner'
import SectionHeading from '../components/ui/SectionHeading'
import StarPattern from '../components/ui/StarPattern'
import Rosette from '../components/ui/Rosette'
import Framed from '../components/ui/Framed'
import NameOrigin from '../components/about/NameOrigin'
import Timeline from '../components/about/Timeline'
import PageNav from '../components/ui/PageNav'
import Reveal from '../components/ui/Reveal'
import Sources from '../components/ui/Sources'

const sections = [
  { id: 'name', label: 'الاسم' },
  { id: 'history', label: 'التاريخ' },
  { id: 'geography', label: 'الجغرافيا' },
  { id: 'economy', label: 'الاقتصاد' },
  { id: 'districts', label: 'الأحياء' },
  { id: 'sources', label: 'المصادر' },
]

const geoIcons = [IconMapPin, IconMountain, IconDroplet, IconUsers]
const ecoIcons = [IconPlant2, IconTrees, IconMilk, IconHammer]

function Diamond({ Icon, onDark }) {
  return (
    <span className="grid size-14 rotate-45 place-items-center border border-wheat-400 transition duration-500 group-hover:bg-wheat-400">
      <Icon size={24} stroke={1.5} className={`-rotate-45 transition duration-500 group-hover:text-forest-900 ${onDark ? 'text-wheat-400' : 'text-wheat-600 dark:text-wheat-400'}`} />
    </span>
  )
}

function About() {
  return (
    <>
      <title>عن المدينة — مدينة الباب</title>
      <PageBanner image={cityPanorama} alt="منظر عام لمدينة الباب" eyebrow="عن المدينة" title="حكاية الباب" text="من «باب بُزاعة» بمعجم البلدان، لمدينة من أكبر مدن ريف حلب اليوم." crumbs={[{ label: 'الرئيسية', to: '/' }, { label: 'عن المدينة' }]} />
      <PageNav items={sections} />

      <NameOrigin />
      <Timeline />

      <section id="geography" className="wrap scroll-mt-40 py-28">
        <SectionHeading eyebrow="الجغرافيا" title="الموقع والطبيعة" text="مدينة بهضبة حلب، على سفح جبل وبين سهول ووادي نهر." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {geography.map((item, i) => (
            <Reveal key={item.title} delay={i * 120} className="group flex flex-col items-center border border-wheat-400 bg-card p-2">
              <div className="flex h-full w-full flex-col items-center border border-line px-6 py-9 text-center">
                <Diamond Icon={geoIcons[i]} />
                <h3 className="mt-7 text-2xl font-bold text-head">{item.title}</h3>
                <p className="mt-2 leading-[1.8] text-mut">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="economy" className="relative isolate scroll-mt-40 overflow-hidden border-y-[3px] border-double border-wheat-400 bg-forest-900 py-28 text-wheat-100">
        <StarPattern opacity={0.08} />
        <div className="wrap">
          <SectionHeading onDark eyebrow="الاقتصاد" title="شغل أهل الباب" text="زراعة وألبان وحِرف وتجارة، من السهل للسوق." />
          <div className="mt-16 grid border border-wheat-400/25 sm:grid-cols-2 lg:grid-cols-4">
            {economy.map((item, i) => (
              <Reveal key={item.title} delay={i * 120} className="group flex flex-col items-center border-wheat-400/25 px-7 py-11 text-center not-last:border-b sm:not-last:border-e lg:border-b-0">
                <Diamond Icon={ecoIcons[i]} onDark />
                <h3 className="mt-7 text-2xl font-bold">{item.title}</h3>
                <p className="mt-2 leading-[1.8] text-wheat-100/85">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="districts" className="wrap flex scroll-mt-40 flex-wrap items-center gap-14 py-28">
        <div className="min-w-0 flex-[1_1_440px]">
          <Reveal>
            <p className="text-sm tracking-[4px] text-eye">الأحياء</p>
            <h2 className="mt-3 text-5xl font-bold text-head md:text-6xl">مناطق المدينة</h2>
          </Reveal>
          <ul className="mt-6 border-t border-line">
            {districts.map((item, i) => (
              <Reveal as="li" key={item.title} delay={150 + i * 120} className="flex gap-4 border-b border-line py-6">
                <span className="mt-1.5 shrink-0">
                  <Rosette size={22} />
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-head">{item.title}</h3>
                  <p className="mt-1 text-mut">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={200} className="min-w-0 flex-[1_1_440px]">
          <Framed>
            <img src={goldDomeMosque} alt="جامع بقبة ذهبية في المدينة" loading="lazy" className="block aspect-[4/3] w-full object-cover" />
          </Framed>
        </Reveal>
      </section>

      <Sources ids={['yaqut', 'jubayr', 'discover', 'wiki', 'sham', 'sy24', 'enab-hal', 'hikma']} text="كل معلومة بهالصفحة إلها مصدر. والمعلومات اللي المصادر مختلفة عليها، متل المساحة والارتفاع، ما حطيناها." />
    </>
  )
}

export default About
