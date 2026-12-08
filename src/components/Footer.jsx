import { Link } from 'react-router-dom'
import { links } from './Header'
import DoorMark from './ui/DoorMark'
import Ornament from './ui/Ornament'
import StarPattern from './ui/StarPattern'

function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t-[3px] border-double border-wheat-400 bg-forest-900 text-wheat-100">
      <StarPattern opacity={0.08} />
      <div className="wrap flex flex-col items-center py-20 text-center">
        <DoorMark className="h-[104px] w-[70px]" />
        <p className="mt-6 text-4xl font-bold md:text-5xl">
          سكّر الباب، <span className="text-wheat-400">ورجع زورنا</span>
        </p>
        <Ornament className="mt-8" />
        <nav className="mt-8 flex flex-wrap justify-center gap-8">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="hover:text-wheat-400">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-wheat-400/25">
        <div className="wrap flex flex-wrap justify-between gap-3 py-5 text-sm text-wheat-400">
          <p>دليل مدينة الباب · محافظة حلب</p>
          <p>تصميم وتطوير عليا عصفور</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
