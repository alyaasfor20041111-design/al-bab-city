import Ornament from './Ornament'
import Rosette from './Rosette'

function SectionHeading({ eyebrow, title, text, onDark }) {
  return (
    <div className="flex flex-col items-center text-center">
      <Rosette size={34} />
      <span className={`mt-3.5 text-sm tracking-[4px] ${onDark ? 'text-wheat-400' : 'text-eye'}`}>{eyebrow}</span>
      <h2 className={`mt-3 text-5xl leading-[1.15] font-bold md:text-7xl ${onDark ? 'text-wheat-100' : 'text-head'}`}>{title}</h2>
      <Ornament className="mt-6" />
      {text && <p className={`mt-6 max-w-xl text-lg leading-[1.85] ${onDark ? 'text-wheat-100' : 'text-mut'}`}>{text}</p>}
    </div>
  )
}

export default SectionHeading
