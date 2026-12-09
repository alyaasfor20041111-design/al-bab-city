import { landmarks, places, categories } from './places'

const tagOf = Object.fromEntries(categories.map((c) => [c.id, c.tag]))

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
  ...landmarks.filter((l) => !l.name.startsWith('[')).map((l) => ({ name: l.name, tag: l.type, where: l.text, to: l.slug ? `/landmarks/${l.slug}` : '/landmarks' })),
  ...places.filter((p) => p.cat !== 'land').map((p) => ({ name: p.name, tag: tagOf[p.cat], where: p.where, to: '/directory' })),
]
  .filter((item, i, all) => all.findIndex((other) => other.name === item.name) === i)
  .map((item) => ({ ...item, key: normalize(`${item.name} ${item.tag} ${item.where}`) }))

export function search(query) {
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return index.filter((item) => words.every((w) => item.key.includes(w))).slice(0, 8)
}
