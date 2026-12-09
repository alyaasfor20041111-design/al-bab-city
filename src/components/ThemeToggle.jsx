import { IconMoon, IconSun } from '@tabler/icons-react'
import { useTheme } from '../hooks/useTheme'

function ThemeToggle() {
  const [dark, toggle] = useTheme()

  return (
    <button type="button" onClick={toggle} aria-label={dark ? 'الوضع الفاتح' : 'الوضع الغامق'} className="grid size-11 place-items-center border border-wheat-400 text-wheat-400 transition hover:bg-wheat-400 hover:text-forest-900">
      {dark ? <IconSun size={20} /> : <IconMoon size={20} />}
    </button>
  )
}

export default ThemeToggle
