import { landmarkTypes, landmarksOf } from '../../data/places'

function FilterTabs({ value, onChange }) {
  return (
    <div role="tablist" aria-label="فلترة المعالم" className="flex flex-wrap justify-center gap-2">
      {landmarkTypes.map((type) => (
        <button key={type} type="button" role="tab" aria-selected={value === type} onClick={() => onChange(type)} className={`border px-5 py-2.5 transition ${value === type ? 'border-forest-500 bg-forest-500 text-wheat-100 dark:border-wheat-400 dark:bg-wheat-400 dark:text-forest-900' : 'border-wheat-400 text-ink hover:bg-alt'}`}>
          {type} <span className="text-sm opacity-70">· {landmarksOf(type).length}</span>
        </button>
      ))}
    </div>
  )
}

export default FilterTabs
