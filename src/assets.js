// Pick up every optimised image once, so pages can refer to them by short name.
const files = import.meta.glob('./assets/img/*.webp', { eager: true, query: '?url', import: 'default' })

const map = {}
for (const [path, url] of Object.entries(files)) {
  map[path.split('/').pop().replace('.webp', '')] = url
}

/** Full size image (or the remote URL unchanged). */
export const img = (name) => (name.startsWith('http') ? name : map[name])
/** Smaller version for cards and thumbnails. */
export const thumb = (name) => (name.startsWith('http') ? name : map[`${name}-sm`] || map[name])
