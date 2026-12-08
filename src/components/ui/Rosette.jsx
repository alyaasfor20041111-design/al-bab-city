const points = (c, outer, inner, n) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer
    const a = (Math.PI * i) / n - Math.PI / 2
    return `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')

function Rosette({ size = 30, className = 'text-wheat-400' }) {
  const c = size / 2
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={className}>
      <polygon points={points(c, c, size / 3.2, 8)} fill="none" stroke="currentColor" strokeWidth="1.5" />
      <polygon points={points(c, size / 3.4, size / 5, 8)} fill="currentColor" />
    </svg>
  )
}

export default Rosette
