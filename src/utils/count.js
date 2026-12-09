export const count = (n, [dual, plural, single]) => (n === 2 ? dual : n <= 10 ? `${n} ${plural}` : `${n} ${single}`)
