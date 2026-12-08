import { useId } from 'react'

function StarPattern({ opacity = 0.12 }) {
  const id = useId()
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full">
      <defs>
        <pattern id={id} width="110" height="110" patternUnits="userSpaceOnUse">
          <path d="M33 33h44v44H33z M55 23.9L86.1 55 55 86.1 23.9 55z" fill="none" stroke="#b9a779" strokeOpacity={opacity} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

export default StarPattern
