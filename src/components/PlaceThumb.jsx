import LineIcon from './ui/LineIcon'

function PlaceThumb({ place, size = 'size-14' }) {
  if (place.image) return <img src={place.image} alt="" loading="lazy" className={`${size} shrink-0 rounded-t-full object-cover`} />
  return (
    <span className={`grid ${size} shrink-0 place-items-center rounded-t-full bg-forest-900 text-wheat-400`}>
      <LineIcon name={place.icon ?? place.cat} size={34} />
    </span>
  )
}

export default PlaceThumb
