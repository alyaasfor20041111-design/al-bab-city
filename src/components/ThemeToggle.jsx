import { IconMoon, IconSun } from '@tabler/icons-react'
import { useTheme } from '../hooks/useTheme'
import { iconButton } from './ui/iconButton'

function ThemeToggle() {
  const [dark, toggle] = useTheme()

  return (
    <button type="button" onClick={toggle} aria-label={dark ? 'الوضع الفاتح' : 'الوضع الغامق'} className={iconButton(false)}>
      {dark ? <IconSun size={20} /> : <IconMoon size={20} />}
    </button>
  )
}

export default ThemeToggle
