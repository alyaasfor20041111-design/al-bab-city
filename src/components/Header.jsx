import { useCallback, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { IconMenu2, IconSearch, IconX } from '@tabler/icons-react'
import ThemeToggle from './ThemeToggle'
import Logo from './ui/Logo'
import SearchPanel from './SearchPanel'
import { iconButton } from './ui/iconButton'

export const links = [
  { to: '/', label: 'الرئيسية' },
  { to: '/about', label: 'عن المدينة' },
  { to: '/landmarks', label: 'المعالم' },
  { to: '/directory', label: 'دليل المدينة' },
]

const linkClass = ({ isActive }) => `flex h-11 items-center border px-4 transition ${isActive ? 'border-wheat-400 text-wheat-400' : 'border-transparent hover:border-wheat-400/40 hover:text-wheat-400'}`

function Header() {
  const [menu, setMenu] = useState(false)
  const [searching, setSearching] = useState(false)
  const closeSearch = useCallback(() => setSearching(false), [])
  const closeMenu = () => setMenu(false)

  const toggle = (panel) => {
    setSearching(panel === 'search' && !searching)
    setMenu(panel === 'menu' && !menu)
  }

  return (
    <header className="sticky top-0 z-[1000] border-b-[3px] border-double border-wheat-400 bg-forest-900 text-wheat-100">
      <div className="border-b border-wheat-400/25 text-sm">
        <div className="wrap flex flex-wrap justify-between gap-3 py-2">
          <span>دليل مدينة الباب · محافظة حلب · سوريا</span>
          <span className="hidden text-wheat-400 sm:inline">الدليل التعريفي للمدينة</span>
        </div>
      </div>

      <div className="wrap flex items-center justify-between gap-6 py-3.5">
        <Link to="/" aria-label="الصفحة الرئيسية" onClick={closeMenu}>
          <Logo row />
        </Link>

        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={() => toggle('search')} aria-label="بحث" aria-expanded={searching} className={iconButton(searching)}>
            {searching ? <IconX size={20} /> : <IconSearch size={20} />}
          </button>
          <ThemeToggle />
          <button type="button" onClick={() => toggle('menu')} aria-label="القائمة" aria-expanded={menu} className={`${iconButton(menu)} lg:hidden`}>
            {menu ? <IconX size={20} /> : <IconMenu2 size={20} />}
          </button>
        </div>
      </div>

      {searching && <SearchPanel onClose={closeSearch} />}

      {menu && (
        <nav aria-label="القائمة الرئيسية" className="wrap flex flex-col border-t border-wheat-400/25 py-3 lg:hidden">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={closeMenu} className={({ isActive }) => `flex h-12 items-center border-b border-wheat-400/15 px-2 transition last:border-0 ${isActive ? 'text-wheat-400' : 'hover:text-wheat-400'}`}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Header
