import eagle from '../../assets/images/eagle.png'

function Logo({ row = false, className = '' }) {
  return (
    <span className={`flex items-center text-wheat-400 ${row ? 'gap-3' : 'flex-col gap-1.5'} ${className}`}>
      <span aria-hidden="true" className={`block aspect-[640/487] bg-current ${row ? 'w-14' : 'w-16'}`} style={{ mask: `url(${eagle}) center / contain no-repeat` }} />
      <span className={`leading-tight font-bold ${row ? 'text-2xl' : 'text-xl'}`}>مدينة الباب</span>
    </span>
  )
}

export default Logo
