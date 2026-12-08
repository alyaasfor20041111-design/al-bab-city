function DoorMark({ className }) {
  return (
    <span aria-hidden="true" className={`flex overflow-hidden rounded-t-full border-2 border-b-0 border-wheat-400 ${className}`}>
      <i className="flex-1 border-e border-wheat-400" />
      <i className="flex-1" />
    </span>
  )
}

export default DoorMark
