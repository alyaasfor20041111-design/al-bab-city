const corners = ['top-0 left-0', 'top-0 right-0 -scale-x-100', 'bottom-0 left-0 -scale-y-100', 'bottom-0 right-0 -scale-100']

function Framed({ children, className = '', style }) {
  return (
    <div style={style} className={`relative border border-wheat-400 p-2.5 ${className}`}>
      {corners.map((pos) => (
        <svg key={pos} aria-hidden="true" width="54" height="54" viewBox="0 0 54 54" className={`pointer-events-none absolute z-10 text-wheat-400 ${pos}`}>
          <path d="M2 52V2h50" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M10 52V10h42" fill="none" stroke="currentColor" />
        </svg>
      ))}
      {children}
    </div>
  )
}

export default Framed
