import { Link } from 'react-router-dom'
import Ornament from './Ornament'
import Rosette from './Rosette'

function PageBanner({ image, alt, eyebrow, title, text, crumbs }) {
  return (
    <section className="relative isolate flex min-h-[520px] items-end overflow-hidden bg-forest-900 text-wheat-100">
      <img src={image} alt={alt} className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-900 via-forest-900/70 to-forest-900/30" />
      <div aria-hidden="true" className="absolute inset-4 border border-wheat-400/55 md:inset-6" />
      <div className="wrap relative w-full pt-24 pb-16 text-center">
        <nav aria-label="مسار الصفحة" className="flex flex-wrap items-center justify-center gap-2 text-sm text-wheat-400">
          {crumbs.map((crumb, i) => (
            <span key={crumb.label} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {crumb.to ? <Link to={crumb.to} className="inline-block py-2 hover:text-wheat-100">{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
            </span>
          ))}
        </nav>
        <div className="mt-5 flex justify-center">
          <Rosette size={40} />
        </div>
        <p className="mt-3.5 text-sm tracking-[4px] text-wheat-400">{eyebrow}</p>
        <h1 className="mt-2.5 text-5xl leading-[1.1] font-bold md:text-8xl">{title}</h1>
        <Ornament className="my-6" />
        <p className="mx-auto max-w-2xl text-xl leading-[1.85] font-light">{text}</p>
      </div>
    </section>
  )
}

export default PageBanner
