import { img } from '../assets'

export default function PageHero({ image, title, text }) {
  return (
    <section className="page-hero">
      <img src={img(image)} alt="" className="page-hero-bg" fetchPriority="high" decoding="async" />
      <div className="page-hero-shade" />
      <div className="page-hero-content">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  )
}
