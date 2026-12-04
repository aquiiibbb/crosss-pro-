import { useEffect, useState } from 'react'
import PageHero from '../components/PageHero'
import { img, thumb } from '../assets'

const items = [
  { image: 'singleking', title: 'King Room' },
  { image: 'dba', title: 'Double Room' },
  { image: 'doubleking', title: 'Double King Room' },
  { image: 'hm', title: 'Hotel Exterior' },
  { image: 'bathroom', title: 'Bathroom' },
  { image: 'reception', title: 'Reception' },
  { image: 'rooom', title: 'Accessible King Room' },
  { image: '5', title: 'Twin Room' },
  { image: 'tolet', title: 'Bathroom' },
]

export default function Gallery() {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((o) => (o + 1) % items.length)
      if (e.key === 'ArrowLeft') setOpen((o) => (o - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <PageHero image="hm1" title="A Look Around" text="" />
      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {items.map((it, i) => (
              <button className="gallery-item" key={it.image} onClick={() => setOpen(i)}>
                <img src={thumb(it.image)} alt={it.title} loading="lazy" decoding="async" width="720" height="480" />
                <span>{it.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <button className="lb-close" aria-label="Close">×</button>
          <button className="lb-nav prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + items.length) % items.length) }}>‹</button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={img(items[open].image)} alt={items[open].title} />
            <figcaption>{items[open].title}</figcaption>
          </figure>
          <button className="lb-nav next" aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % items.length) }}>›</button>
        </div>
      )}
    </>
  )
}
