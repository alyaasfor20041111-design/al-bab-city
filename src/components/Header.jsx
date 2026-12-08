import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { IconMenu2, IconX } from '@tabler/icons-react'
import ThemeToggle from './ThemeToggle'
import DoorMark from './ui/DoorMark'

export const links = [
  { to: '/', label: 'الرئيسية' },
  { to: '/about', label: 'عن المدينة' },
  { to: '/landmarks', label: 'المعالم' },
  { to: '/directory', label: 'دليل المدينة' },
]

const linkClass = ({ isActive }) => `border-b-2 pb-1.5 transition ${isActive ? 'border-wheat-400 font-medium text-head' : 'border-transparent hover:text-head'}`

function NavLinks({ items, onClick }) {
  return items.map((link) => (
    <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={onClick} className={linkClass}>
      {link.label}
    </NavLink>
  ))
}

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-[1000] bg-bg">
      <div className="border-b border-wheat-400 bg-forest-900 text-sm text-wheat-100">
        <div className="wrap flex flex-wrap justify-between gap-3 py-2">
          <span>دليل مدينة الباب · محافظة حلب · سوريا</span>
          <span className="hidden text-wheat-400 sm:inline">الدليل التعريفي للمدينة</span>
        </div>
      </div>

      <div className="border-b border-line">
        <div className="wrap grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-3.5">
          <nav className="hidden gap-7 md:flex">
            <NavLinks items={links.slice(0, 2)} />
          </nav>
          <button type="button" onClick={() => setOpen(!open)} aria-label="القائمة" aria-expanded={open} className="grid h-11 w-11 place-items-center border border-wheat-400 md:hidden">
            {open ? <IconX size={22} /> : <IconMenu2 size={22} />}
          </button>

          <Link to="/" className="flex flex-col items-center gap-1.5">
            <DoorMark className="h-12 w-[34px]" />
            <span className="text-xl leading-tight font-bold text-head">مدينة الباب</span>
          </Link>

          <div className="flex items-center justify-end gap-7">
            <nav className="hidden gap-7 md:flex">
              <NavLinks items={links.slice(2)} />
            </nav>
            <ThemeToggle />
          </div>
        </div>

        {open && (
          <nav className="wrap flex flex-col gap-4 pb-5 md:hidden">
            <NavLinks items={links} onClick={() => setOpen(false)} />
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
