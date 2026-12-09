import Rosette from './ui/Rosette'
import LineIcon from './ui/LineIcon'
import StarPattern from './ui/StarPattern'

function LandmarkCard({ item, children }) {
  return (
    <article className="group relative flex h-full flex-col border border-wheat-400 bg-card p-2.5 transition duration-500 hover:-translate-y-1.5">
      <div className="rounded-t-full border border-wheat-400/50 p-1.5">
        <div className="aspect-[4/5] overflow-hidden rounded-t-full">
          {item.image ? (
            <img src={item.image} alt={item.name} loading="lazy" draggable="false" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
          ) : (
            <div className="relative isolate grid h-full place-items-center bg-forest-900 text-wheat-400">
              <StarPattern />
              <span className="transition duration-700 group-hover:scale-110">
                <LineIcon name={item.icon} />
              </span>
            </div>
          )}
        </div>
      </div>
      <span className="absolute top-0.5 left-1/2 -translate-1/2 bg-card px-1.5">
        <Rosette size={28} />
      </span>
      <div className="flex flex-1 flex-col items-center px-3 pt-5 pb-3 text-center">
        <span className="text-sm tracking-[2px] text-eye">{item.type}</span>
        <h3 className="mt-1.5 text-2xl font-bold text-head">{item.name}</h3>
        <p className="mt-2 leading-[1.8] text-mut">{item.text}</p>
        {children}
      </div>
    </article>
  )
}

export default LandmarkCard
