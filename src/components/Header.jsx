import { useCallback, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { IconMenu2, IconSearch, IconX } from '@tabler/icons-react'
import ThemeToggle from './ThemeToggle'
import Logo from './ui/Logo'
import SearchPanel from './SearchPanel'

export const links = [
  { to: '/', label: 'الرئيسية' },
  { to: '/about', label: 'عن المدينة' },
  { to: '/landmarks', label: 'المعالم' },
  { to: '/directory', label: 'دليل المدينة' },
]

const linkClass = ({ isActive }) => `border-b-2 pb-1.5 transition ${isActive ? 'border-wheat-400 text-wheat-400' : 'border-transparent hover:text-wheat-400'}`

function NavLinks({ items, onClick }) {
  return items.map((link) => (
    <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={onClick} className={linkClass}>
      {link.label}
    </NavLink>
  ))
}

function Header() {
  const [open, setOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const closeSearch = useCallback(() => setSearching(false), [])

  return (
    <header className="sticky top-0 z-[1000] border-b-[3px] border-double border-wheat-400 bg-forest-900 text-wheat-100">
      <div className="border-b border-wheat-400/25 text-sm">
        <div className="wrap flex flex-wrap justify-between gap-3 py-2">
          <span>دليل مدينة الباب · محافظة حلب · سوريا</span>
          <span className="hidden text-wheat-400 sm:inline">الدليل التعريفي للمدينة</span>
        </div>
      </div>

      <div className="wrap grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-3">
        <nav className="hidden gap-8 md:flex">
          <NavLinks items={links.slice(0, 2)} />
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-label="القائمة" aria-expanded={open} className="grid size-11 place-items-center border border-wheat-400 text-wheat-400 md:hidden">
          {open ? <IconX size={22} /> : <IconMenu2 size={22} />}
        </button>

        <Link to="/" aria-label="الصفحة الرئيسية">
          <Logo />
        </Link>

        <div className="flex items-center justify-end gap-8">
          <nav className="hidden gap-8 md:flex">
            <NavLinks items={links.slice(2)} />
          </nav>
          <div className="flex gap-2">
            <button type="button" onClick={() => setSearching(!searching)} aria-label="بحث" aria-expanded={searching} className={`grid size-11 place-items-center border border-wheat-400 transition ${searching ? 'bg-wheat-400 text-forest-900' : 'text-wheat-400 hover:bg-wheat-400 hover:text-forest-900'}`}>
              {searching ? <IconX size={20} /> : <IconSearch size={20} />}
            </button>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {searching && <SearchPanel onClose={closeSearch} />}

      {open && (
        <nav className="wrap flex flex-col gap-4 border-t border-wheat-400/25 py-5 md:hidden">
          <NavLinks items={links} onClick={() => setOpen(false)} />
        </nav>
      )}
    </header>
  )
}

export default Header
