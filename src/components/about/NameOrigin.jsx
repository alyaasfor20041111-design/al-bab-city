import { naming } from '../../data/about'
import { useInView } from '../../hooks/useInView'
import Framed from '../ui/Framed'
import Ornament from '../ui/Ornament'
import Rosette from '../ui/Rosette'

function NameOrigin() {
  const [ref, shown] = useInView(0.2)
  const fade = (delay) => ({ className: `transition duration-1000 ${shown ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`, style: { transitionDelay: `${delay}ms` } })

  return (
    <section ref={ref} id="name" className="wrap flex scroll-mt-40 flex-wrap items-center gap-14 py-28">
      <div className="min-w-0 flex-[1_1_460px]">
        <div {...fade(0)}>
          <p className="text-sm tracking-[4px] text-eye">الاسم والتسمية</p>
          <h2 className="mt-3 text-5xl leading-[1.2] font-bold text-head md:text-6xl">ليش اسمها الباب؟</h2>
        </div>
        <ul className="mt-8 flex flex-col gap-6">
          {naming.map((item, i) => (
            <li key={item.title} {...fade(200 + i * 150)}>
              <h3 className="flex items-center gap-2.5 text-xl font-bold text-head">
                <Rosette size={20} />
                {item.title}
              </h3>
              <p className="mt-1.5 ps-[30px] text-lg leading-[1.9] text-mut">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0 flex-[1_1_440px]">
        <Framed {...fade(300)}>
          <figure className="border border-line bg-alt px-5 py-12 text-center sm:px-8 sm:py-14 md:px-12">
            <blockquote className="text-2xl leading-[1.8] font-bold text-head sm:text-3xl">«الباب: بُليدة في طرف وادي بُطنان من أعمال حلب، وتُعرف بباب بُزاعة»</blockquote>
            <Ornament className="mt-7" />
            <figcaption className="mt-5 text-mut">ياقوت الحموي · معجم البلدان</figcaption>
          </figure>
        </Framed>
      </div>
    </section>
  )
}

export default NameOrigin
