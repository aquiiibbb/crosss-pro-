import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { rooms, BOOKING_URL } from '../rooms'
import { img, thumb } from '../assets'
import {
  IconPeople, IconRuler, IconTree, IconBath, IconTv, IconWifi, IconBed, IconFridge, IconSofa, IconSnow, IconAccess, IconKey, IconClock,
} from '../icons'

const amenities = [
  [IconWifi, 'Free WiFi'], [IconTv, 'Flat-screen TV'], [IconBath, 'Private bathroom'], [IconSnow, 'Air conditioning'],
  [IconFridge, 'Microwave & refrigerator'], [IconSofa, 'Work desk'], [IconBed, 'Fresh linen & towels'],
]

export default function RoomDetail({ roomId }) {
  const room = rooms.find((r) => r.id === roomId)
  const [active, setActive] = useState(0)
  if (!room) return <Navigate to="/room" replace />

  // local photos first, then remote ones
  const gallery = [...room.gallery].sort((a, b) => Number(a.startsWith('http')) - Number(b.startsWith('http')))
  const accessible = /disability/i.test(room.name)
  const others = rooms.filter((r) => r.id !== room.id).slice(0, 3)

  return (
    <>
      <section className="detail-top">
        <div className="container">
          <Link to="/room" className="back-link">← All rooms</Link>
          <div className="gallery-view">
            <div className="gallery-main">
              <img key={active} src={img(gallery[active])} alt={room.name} fetchPriority="high" decoding="async" />
            </div>
            <div className="gallery-thumbs">
              {gallery.map((g, i) => (
                <button key={g} className={i === active ? 'active' : ''} onClick={() => setActive(i)} aria-label={`Photo ${i + 1}`}>
                  <img src={thumb(g)} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section detail-body">
        <div className="container detail-grid">
          <div>
            <h1 className="detail-title">{room.name}</h1>
            <div className="detail-facts">
              <div><IconPeople size={32} /><span><small>Guests</small><b>{room.guests} persons</b></span></div>
              <div><IconRuler size={32} /><span><small>Size</small><b>{room.area} m²</b></span></div>
              <div><IconTree size={32} /><span><small>View</small><b>Garden</b></span></div>
            </div>

            <h2 className="h3">Overview</h2>
            <p className="lead">{room.summary}</p>
            <p className="lead">
              Enjoy an <b>en-suite bathroom</b>, <b>flat-screen TV</b>, <b>free WiFi</b> and a handy <b>work desk</b>.
              Towels and toiletries are provided, and a microwave and refrigerator are available for your convenience.
            </p>

            <h2 className="h3">Room amenities</h2>
            <div className="amenity-chips">
              {amenities.map(([Icon, label]) => (
                <div key={label}><Icon size={38} /><span>{label}</span></div>
              ))}
              {accessible && <div><IconAccess size={38} /><span>Accessible facilities</span></div>}
            </div>

            <h2 className="h3">Booking rules</h2>
            <div className="rules">
              <div>
                <IconKey size={42} />
                <h4>Check-in</h4>
                <p>From 14:00. Guests must show photo ID and a credit card at check-in. Please let the property know your arrival time in advance.</p>
              </div>
              <div>
                <IconClock size={42} />
                <h4>Check-out</h4>
                <p>Until 10:00.</p>
              </div>
            </div>
          </div>

          <aside className="book-card">
            <h3>Reserve this room</h3>
            <p>Best available rate when you book direct.</p>
            <a className="btn btn-primary btn-block btn-lg" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Now</a>
            <a className="btn btn-outline btn-block" href="tel:+17724658600">Call +1 772 465 8600</a>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Other rooms you may like</h2>
          </div>
          <div className="room-grid">
            {others.map((r) => (
              <article className="room-card" key={r.id}>
                <Link to={`/page${r.id}`} className="room-media"><img src={thumb(r.cover)} alt={r.name} loading="lazy" decoding="async" width="720" height="480" /></Link>
                <div className="room-body">
                  <h3 className="room-name"><Link to={`/page${r.id}`}>{r.name.trim()}</Link></h3>
                  <div className="room-actions"><Link to={`/page${r.id}`} className="btn btn-outline">View room</Link></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
