import { useCallback, useRef, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { IconMenu2, IconSearch, IconX } from '@tabler/icons-react'
import ThemeToggle from './ThemeToggle'
import Logo from './ui/Logo'
import SearchPanel from './SearchPanel'
import MobileMenu from './MobileMenu'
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
  const menuButton = useRef(null)
  const closeMenu = useCallback(() => {
    setMenu(false)
    menuButton.current.focus()
  }, [])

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

      <div className="wrap flex items-center justify-between gap-3 py-3.5 sm:gap-6">
        <Link to="/" aria-label="الصفحة الرئيسية" className="min-w-0">
          <Logo row />
        </Link>

        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button type="button" onClick={() => toggle('search')} aria-label="بحث" aria-expanded={searching} className={iconButton(searching)}>
            {searching ? <IconX size={20} /> : <IconSearch size={20} />}
          </button>
          <ThemeToggle />
          <button ref={menuButton} type="button" onClick={() => toggle('menu')} aria-label="القائمة" aria-expanded={menu} className={`${iconButton(menu)} lg:hidden`}>
            <IconMenu2 size={20} />
          </button>
        </div>
      </div>

      {searching && <SearchPanel onClose={closeSearch} />}

      {menu && <MobileMenu links={links} onClose={closeMenu} />}
    </header>
  )
}

export default Header
