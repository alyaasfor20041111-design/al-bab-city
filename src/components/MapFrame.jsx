import { lazy, Suspense } from 'react'
import Framed from './ui/Framed'

const CityMap = lazy(() => import('./CityMap'))

function MapFrame({ className = '' }) {
  return (
    <Framed className={`isolate z-0 min-h-[600px] min-w-0 p-2 ${className}`}>
      <div className="h-full min-h-[580px]">
        <Suspense fallback={<div className="grid h-full min-h-[580px] place-items-center bg-forest-900 text-wheat-100">جاري تحميل الخريطة…</div>}>
          <CityMap />
        </Suspense>
      </div>
    </Framed>
  )
}

export default MapFrame
