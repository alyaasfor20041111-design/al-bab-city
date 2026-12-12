import Rosette from './Rosette'

function Ornament({ className = '' }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-4 text-wheat-400 ${className}`}>
      <i className="h-px w-12 bg-current sm:w-20 md:w-24" />
      <i className="size-1.5 rotate-45 bg-current" />
      <Rosette size={26} className="" />
      <i className="size-1.5 rotate-45 bg-current" />
      <i className="h-px w-12 bg-current sm:w-20 md:w-24" />
    </div>
  )
}

export default Ornament
