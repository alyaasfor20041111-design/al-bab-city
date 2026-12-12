import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { IconX } from '@tabler/icons-react'
import Logo from './ui/Logo'
import Ornament from './ui/Ornament'
import Rosette from './ui/Rosette'
import StarPattern from './ui/StarPattern'
import { iconButton } from './ui/iconButton'

function MobileMenu({ links, onClose }) {
  const close = useRef(null)

  useEffect(() => {
    close.current.focus()
    const root = document.documentElement
    root.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[1050] lg:hidden">
      <div aria-hidden="true" onClick={onClose} className="menu-fade absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm" />

      <aside role="dialog" aria-modal="true" aria-label="القائمة الرئيسية" className="menu-in absolute inset-y-0 right-0 isolate flex w-[min(20rem,86vw)] flex-col overflow-y-auto border-s-[3px] border-double border-wheat-400 bg-forest-900 text-wheat-100">
        <StarPattern opacity={0.1} />

        <div className="flex items-center justify-between gap-4 border-b border-wheat-400/25 px-5 py-4">
          <Logo row />
          <button ref={close} type="button" onClick={onClose} aria-label="إغلاق القائمة" className={iconButton(false)}>
            <IconX size={20} />
          </button>
        </div>

        <nav aria-label="القائمة الرئيسية" className="flex flex-col px-5 py-4">
          {links.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={onClose}
              style={{ animationDelay: `${120 + i * 70}ms` }}
              className={({ isActive }) => `rise flex h-14 items-center gap-3 border-b border-wheat-400/15 text-lg transition last:border-0 ${isActive ? 'text-wheat-400' : 'hover:text-wheat-400'}`}
            >
              {({ isActive }) => (
                <>
                  <Rosette size={16} className={isActive ? 'text-wheat-400' : 'text-wheat-400/35'} />
                  {link.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto px-5 pt-6 pb-8 text-center">
          <Ornament />
          <p className="mt-4 text-sm text-wheat-100/70">دليل مدينة الباب · محافظة حلب · سوريا</p>
        </div>
      </aside>
    </div>
  )
}

export default MobileMenu
