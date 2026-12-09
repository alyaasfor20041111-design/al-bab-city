import { landmarks, places, tagOf } from './places'

const normalize = (text) =>
  text
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .toLowerCase()

const pages = [
  { name: 'عن المدينة', tag: 'صفحة', where: 'التاريخ والجغرافيا والأحياء', to: '/about' },
  { name: 'المعالم', tag: 'صفحة', where: 'مساجد وأسواق وآثار', to: '/landmarks' },
  { name: 'دليل المدينة', tag: 'صفحة', where: 'الأسواق والمطاعم والمشافي مع الخريطة', to: '/directory' },
]

const index = [
  ...pages,
  ...landmarks.map((l) => ({ name: l.name, tag: l.type, where: l.text, to: `/landmarks#${l.id}` })),
  ...places.filter((p) => !p.group).map((p) => ({ name: p.name, tag: tagOf[p.cat], where: p.where, to: `/directory?q=${encodeURIComponent(p.name)}` })),
].filter((item, i, all) => all.findIndex((other) => other.name === item.name) === i)

export function filterByQuery(list, query, details) {
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean)
  if (!words.length) return list
  const has = (text) => words.every((w) => normalize(text).includes(w))
  return list.filter((item) => has(`${item.name} ${details(item)}`)).sort((a, b) => has(b.name) - has(a.name))
}

export const search = (query) => (query.trim() ? filterByQuery(index, query, (item) => `${item.tag} ${item.where}`).slice(0, 8) : [])
