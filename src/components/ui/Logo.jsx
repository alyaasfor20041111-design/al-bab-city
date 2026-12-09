import eagle from '../../assets/images/eagle.png'

function Logo({ className = '' }) {
  return (
    <span className={`flex flex-col items-center gap-1.5 text-wheat-400 ${className}`}>
      <span aria-hidden="true" className="block aspect-[640/487] w-16 bg-current" style={{ mask: `url(${eagle}) center / contain no-repeat` }} />
      <span className="text-xl leading-tight font-bold">مدينة الباب</span>
    </span>
  )
}

export default Logo
