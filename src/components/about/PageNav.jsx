const items = [
  { id: 'name', label: 'الاسم' },
  { id: 'history', label: 'التاريخ' },
  { id: 'geography', label: 'الجغرافيا' },
  { id: 'economy', label: 'الاقتصاد' },
  { id: 'districts', label: 'الأحياء' },
  { id: 'sources', label: 'المصادر' },
]

function PageNav() {
  return (
    <nav aria-label="أقسام الصفحة" className="border-b border-line bg-bg">
      <ul className="wrap flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
        {items.map((item) => (
          <li key={item.id} className="shrink-0">
            <a href={`#${item.id}`} className="block border border-transparent px-4 py-2 text-mut transition hover:border-wheat-400 hover:text-head">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default PageNav
