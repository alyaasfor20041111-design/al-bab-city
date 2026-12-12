import eagle from '../../assets/images/eagle.png'

function Logo({ row = false, className = '' }) {
  return (
    <span className={`flex items-center whitespace-nowrap text-wheat-400 ${row ? 'gap-2 min-[360px]:gap-2.5 sm:gap-3' : 'flex-col gap-1.5'} ${className}`}>
      <span aria-hidden="true" className={`block aspect-[640/487] bg-current ${row ? 'w-9 shrink-0 min-[360px]:w-11 sm:w-14' : 'w-16'}`} style={{ mask: `url(${eagle}) center / contain no-repeat` }} />
      <span className={`leading-tight font-bold ${row ? 'text-lg min-[360px]:text-xl sm:text-2xl' : 'text-xl'}`}>مدينة الباب</span>
    </span>
  )
}

export default Logo
