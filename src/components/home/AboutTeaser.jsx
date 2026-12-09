import { Link } from 'react-router-dom'
import { IconArrowLeft } from '@tabler/icons-react'
import { useInView } from '../../hooks/useInView'
import aerialCenter from '../../assets/images/aerial-center.jpg'
import mainStreet from '../../assets/images/main-street.jpg'
import Rosette from '../ui/Rosette'

const highlights = [
  { title: 'الموقع', text: 'على السفح الشرقي لجبل الشيخ عقيل، 38 كم شمال شرق حلب.' },
  { title: 'التاريخ', text: 'فُتحت عام 638 م على يد حبيب بن مسلمة الفهري.' },
  { title: 'الأسواق', text: 'سوق مسقوف عمره أكتر من 250 سنة بقلب البلدة القديمة.' },
  { title: 'الرزق', text: 'زراعة وألبان وأجبان، وأهلها مشهورين بحرفة الحدادة.' },
]

function AboutTeaser() {
  const [ref, shown] = useInView(0.2)
  const reveal = (delay) => ({ className: `transition duration-1000 ease-out ${shown ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`, style: { transitionDelay: `${delay}ms` } })

  return (
    <section ref={ref} aria-label="عن المدينة" className="overflow-hidden bg-bg py-28">
      <div className="wrap flex flex-wrap items-center gap-16">
        <div className="min-w-0 flex-[1_1_480px]">
          <div {...reveal(0)}>
            <span className="flex items-center gap-3 text-sm tracking-[4px] text-eye">
              <i className="h-px w-10 bg-current" />
              عن المدينة
            </span>
            <h2 className="mt-4 text-5xl leading-[1.2] font-bold text-head md:text-6xl">
              بُليدة الأسواق،
              <br />
              <span className="text-wheat-600 dark:text-wheat-400">بوابة الشمال</span>
            </h2>
          </div>
          <p {...reveal(150)}>
            <span className="mt-6 block text-lg leading-[2] text-mut">
              ذكرها ابن جبير بأسواقها الكثيرة، وسمّاها ياقوت الحموي «باب بُزاعة». وكانت قديماً تنعرف باسم «تيماء». ومن تل بطنان بشمالها لسوقها المسقوف بقلب بلدتها القديمة، الباب مدينة إلها حكاية طويلة.
            </span>
          </p>

          <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {highlights.map((item, i) => (
              <div key={item.title} {...reveal(300 + i * 120)}>
                <dt className="flex items-center gap-2.5 text-lg font-bold text-head">
                  <Rosette size={20} />
                  {item.title}
                </dt>
                <dd className="mt-1.5 ps-[30px] leading-[1.8] text-mut">{item.text}</dd>
              </div>
            ))}
          </dl>

          <div {...reveal(800)}>
            <Link to="/about" className="group mt-11 inline-flex items-center gap-3 bg-forest-500 px-8 py-4 font-medium text-wheat-100 transition hover:bg-forest-900 dark:bg-wheat-400 dark:text-forest-900 dark:hover:bg-wheat-100">
              اقرأ أكثر عن المدينة
              <IconArrowLeft size={20} className="transition group-hover:-translate-x-1.5" />
            </Link>
          </div>
        </div>

        <div className="relative min-w-0 flex-[1_1_420px]">
          <div aria-hidden="true" className={`absolute -top-6 -right-6 h-2/3 w-2/3 border border-wheat-400 transition duration-1000 ${shown ? 'opacity-100' : 'opacity-0'}`} />
          <div className="relative grid grid-cols-[1.2fr_1fr] items-end gap-5">
            <figure className={`overflow-hidden rounded-t-full border border-wheat-400 p-2 transition duration-1000 ease-out ${shown ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
              <img src={aerialCenter} alt="وسط مدينة الباب من الأعلى" loading="lazy" className="aspect-[3/4] w-full rounded-t-full object-cover" />
            </figure>
            <figure className={`mb-16 overflow-hidden rounded-t-full border border-wheat-400 p-2 transition duration-1000 ease-out delay-300 ${shown ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'}`}>
              <img src={mainStreet} alt="شارع من شوارع مدينة الباب" loading="lazy" className="aspect-[3/4] w-full rounded-t-full object-cover" />
            </figure>
          </div>
          <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 border border-wheat-400 bg-forest-900 px-6 py-3 text-center whitespace-nowrap text-wheat-100 transition duration-1000 delay-700 ${shown ? 'opacity-100' : 'opacity-0'}`}>
            <span className="text-2xl font-bold text-wheat-400">+1300</span> سنة من التاريخ المكتوب
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutTeaser
