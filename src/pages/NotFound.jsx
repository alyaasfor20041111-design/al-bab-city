import { Link } from 'react-router-dom'
import { links } from '../components/Header'
import StarPattern from '../components/ui/StarPattern'
import Rosette from '../components/ui/Rosette'
import Ornament from '../components/ui/Ornament'

function NotFound() {
  return (
    <section className="relative isolate flex min-h-[75vh] items-center overflow-hidden bg-forest-900 py-24 text-wheat-100">
      <title>الصفحة مو موجودة — مدينة الباب</title>
      <StarPattern opacity={0.08} />
      <div aria-hidden="true" className="absolute inset-4 border border-wheat-400/55 md:inset-6" />
      <div className="wrap rise text-center">
        <Rosette size={44} className="mx-auto text-wheat-400" />
        <p className="mt-4 text-8xl font-bold text-wheat-400 tabular-nums md:text-9xl">404</p>
        <h1 className="mt-4 text-4xl font-bold md:text-6xl">الصفحة مو موجودة</h1>
        <Ornament className="my-6" />
        <p className="mx-auto max-w-xl text-lg leading-[1.85]">يمكن الرابط غلط أو الصفحة انشالت. اختار من هون وين بدك تروح:</p>
        <nav aria-label="صفحات الموقع" className="mt-10 flex flex-wrap justify-center gap-3">
          {links.map((link, i) => (
            <Link key={link.to} to={link.to} className={`px-7 py-3.5 font-medium transition ${i === 0 ? 'bg-wheat-400 text-forest-900 hover:bg-wheat-100' : 'border border-wheat-400 hover:bg-wheat-400 hover:text-forest-900'}`}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}

export default NotFound
