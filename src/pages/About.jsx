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

function About() {
  return (
    <>
      <title>عن المدينة — مدينة الباب</title>
      <PageBanner image={cityPanorama} alt="منظر عام لمدينة الباب" eyebrow="عن المدينة" title="حكاية الباب" text="من «باب بُزاعة» بمعجم البلدان، لمدينة من أكبر مدن ريف حلب اليوم." crumbs={[{ label: 'الرئيسية', to: '/' }, { label: 'عن المدينة' }]} />

      <NameOrigin />
      <Timeline />

      <section className="wrap py-28">
        <SectionHeading eyebrow="الجغرافيا" title="الموقع والطبيعة" text="مدينة بهضبة حلب، على سفح جبل وبين سهول ووادي نهر." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {geography.map((item) => (
            <div key={item.title} className="border-t-2 border-wheat-400 bg-alt p-7 transition duration-500 hover:-translate-y-1">
              <h3 className="text-2xl font-bold text-head">{item.title}</h3>
              <p className="mt-2 leading-[1.8] text-mut">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-forest-900 py-28 text-wheat-100">
        <StarPattern opacity={0.08} />
        <div className="wrap">
          <SectionHeading onDark eyebrow="الاقتصاد" title="شغل أهل الباب" text="زراعة وألبان وحِرف وتجارة، من السهل للسوق." />
          <Framed className="mt-16 border-wheat-400/45 p-0">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4">
              {economy.map((item) => (
                <div key={item.title} className="flex flex-col items-center border-wheat-400/35 px-7 py-9 text-center not-last:border-b sm:not-last:border-e lg:border-b-0">
                  <Rosette size={30} />
                  <h3 className="mt-4 text-2xl font-bold">{item.title}</h3>
                  <p className="mt-2 leading-[1.8] font-light">{item.text}</p>
                </div>
              ))}
            </div>
          </Framed>
        </div>
      </section>

      <section className="wrap flex flex-wrap items-center gap-14 py-28">
        <div className="min-w-0 flex-[1_1_440px]">
          <p className="text-sm tracking-[4px] text-eye">الأحياء</p>
          <h2 className="mt-3 text-5xl font-bold text-head md:text-6xl">مناطق المدينة</h2>
          <ul className="mt-6 border-t border-line">
            {districts.map((item) => (
              <li key={item.title} className="flex gap-4 border-b border-line py-6">
                <span className="mt-1.5 shrink-0">
                  <Rosette size={22} />
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-head">{item.title}</h3>
                  <p className="mt-1 text-mut">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <Framed className="min-w-0 flex-[1_1_440px]">
          <img src={goldDomeMosque} alt="جامع بقبة ذهبية في المدينة" loading="lazy" className="block aspect-[4/3] w-full object-cover" />
        </Framed>
      </section>
    </>
  )
}

export default About
