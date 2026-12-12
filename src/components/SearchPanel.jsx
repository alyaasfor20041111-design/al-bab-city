import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IconSearch } from '@tabler/icons-react'
import { search } from '../data/search'

const suggestions = ['السوق المسقوف', 'مشفى', 'جامع', 'مطعم']

function SearchPanel({ onClose }) {
  const [query, setQuery] = useState('')
  const input = useRef(null)
  const navigate = useNavigate()
  const results = search(query)

  const openFirst = (e) => {
    e.preventDefault()
    if (!results.length) return
    navigate(results[0].to)
    onClose()
  }

  useEffect(() => {
    input.current.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="border-t border-wheat-400/25 bg-forest-900 pb-7">
      <div className="wrap max-w-3xl pt-6">
        <form role="search" onSubmit={openFirst} className="flex items-center gap-3 border border-wheat-400 bg-forest-500/40 px-5 focus-within:bg-forest-500/70">
          <IconSearch size={22} className="shrink-0 text-wheat-400" />
          <label htmlFor="site-search" className="sr-only">
            ابحث بالموقع
          </label>
          <input ref={input} id="site-search" type="text" enterKeyHint="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث عن معلم، سوق، مطعم أو مشفى…" autoComplete="off" className="h-14 min-w-0 flex-1 bg-transparent text-lg text-wheat-100 outline-none placeholder:text-wheat-100/60" />
          <kbd className="hidden border border-wheat-400/50 px-2 text-xs text-wheat-400 sm:block">Esc</kbd>
        </form>

        {!query && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-wheat-400">جرّب:</span>
            {suggestions.map((s) => (
              <button key={s} type="button" onClick={() => setQuery(s)} className="border border-wheat-400/40 px-3 py-1 transition hover:border-wheat-400 hover:text-wheat-400">
                {s}
              </button>
            ))}
          </div>
        )}

        {query && (
          <ul className="mt-3 max-h-[50vh] overflow-auto border border-wheat-400/40">
            {results.length ? (
              results.map((r) => (
                <li key={r.name + r.where} className="border-b border-wheat-400/20 last:border-0">
                  <Link to={r.to} onClick={onClose} className="flex items-center gap-4 px-5 py-3.5 transition hover:bg-forest-500">
                    <span className="shrink-0 bg-wheat-400 px-2.5 py-0.5 text-xs text-forest-900">{r.tag}</span>
                    <span className="min-w-0">
                      <span className="block font-medium">{r.name}</span>
                      <span className="block truncate text-sm text-wheat-100/75">{r.where}</span>
                    </span>
                  </Link>
                </li>
              ))
            ) : (
              <li className="px-5 py-6 text-center text-wheat-100/80">ما في نتائج لـ«{query}». جرّب كلمة تانية.</li>
            )}
          </ul>
        )}
      </div>
    </div>
  )
}

export default SearchPanel
