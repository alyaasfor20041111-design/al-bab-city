const paths = {
  dome: 'M20 100h80M30 100V62h60v38M33 62a27 27 0 0 1 54 0M60 35V22M52 100V84a8 8 0 0 1 16 0v16M40 75v8M80 75v8',
  souq: 'M10 100V52h100v48M8 52l52-26 52 26M20 100V74a10 10 0 0 1 20 0v26M50 100V74a10 10 0 0 1 20 0v26M80 100V74a10 10 0 0 1 20 0v26',
  tell: 'M5 100Q60 38 115 100M38 74V56h9v12M56 63V44h9v20M74 69V52h9v16M5 100h110',
  mountain: 'M5 100L45 42l16 22 14-18 40 54zM45 42l-8 14 8-4 8 6',
  food: 'M14 74h92M22 74a38 38 0 0 1 76 0M60 36v-8M8 86h104',
  health: 'M25 100V45h70v55M15 100h90M60 55v24M48 67h24M52 100V86h16v14',
  road: 'M40 104L54 20M80 104L66 20M60 96v-10M60 72v-10M60 50v-9M60 31v-7M30 104h60',
}

function LineIcon({ name, size = 130 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}

export default LineIcon
