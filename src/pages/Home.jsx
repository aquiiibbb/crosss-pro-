import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import RoomCard from '../components/RoomCard'
import useReveal from '../components/useReveal'
import { rooms, BOOKING_URL } from '../rooms'
import { img } from '../assets'
import {
  IconCheck, IconParking, IconWifi, IconClock, IconKey, IconTree, IconFork, IconPlane, IconBeach,
} from '../icons'

const slides = [
  { image: '1', title: '' },
  { image: '2', title: '' },
  { image: 'reception', title: '' },
  { image: 'bahar1', title: '' },
]

const quick = [
  { Icon: IconKey, label: 'Check-in', value: 'From 3:00 PM' },
  { Icon: IconClock, label: 'Check-out', value: 'Until 11:00 AM' },
  { Icon: IconWifi, label: 'Free WiFi', value: 'In every room' },
  { Icon: IconParking, label: 'Free parking', value: 'On site' },
]

const highlights = [
  'Free parking', 'Free WiFi', 'Non-smoking rooms', 'Facilities for disabled guests', 'Comfortable rooms', '24/7 reservation',
]

const surroundings = [
  { Icon: IconTree, title: 'Top attractions', items: [['The Savannahs Recreation Area', '9 miles'], ['Fort Pierce Inlet State Park', '14 miles'], ['Navy Seal Museum', '16 miles'], ['Pepper Beach State Recreation Area', '19 miles']] },
  { Icon: IconFork, title: 'Restaurants & cafes', items: [["Cafe/bar · Dunkin'", '150 m'], ['Restaurant · La Granja', '200 m'], ["Restaurant · Arby's", '200 m']] },
  { Icon: IconPlane, title: 'Closest airports', items: [['Vero Beach Municipal Airport', '28 miles'], ['Witham Field Airport', '37 miles'], ['Melbourne International Airport', '84 miles']] },
  { Icon: IconBeach, title: 'Beaches nearby', items: [['Fort Pierce Beach', '9 miles']] },
]

export default function Home() {
  const [current, setCurrent] = useState(0)
  useReveal()

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [])

  return (
    <>
      <section className="hero" aria-roledescription="carousel">
        {slides.map((s, i) => (
          <div key={s.image} className={`hero-slide ${i === current ? 'active' : ''}`} aria-hidden={i !== current}>
            <img
              src={img(s.image)}
              alt=""
              fetchPriority={i === 0 ? 'high' : 'low'}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </div>
        ))}
        <div className="hero-shade" />

        <div className="hero-content">
          {slides.map((s, i) => (
            <div key={s.title} className={`hero-text ${i === current ? 'active' : ''}`}>
              <h1>{s.title}</h1>
              <p>{s.text}</p>
            </div>
          ))}
         
        </div>

        <div className="hero-dots" role="tablist">
          {slides.map((s, i) => (
            <button key={s.image} className={i === current ? 'active' : ''} onClick={() => setCurrent(i)} aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
      </section>

      <div className="quick-wrap">
        <div className="quick-bar">
          {quick.map(({ Icon, label, value }) => (
            <div className="quick-item" key={label}>
              <Icon size={34} />
              <div>
                <small>{label}</small>
                <b>{value}</b>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container about-grid">
          <div className="about-media reveal">
            <img src={img('bahar1')} alt="Crossroads Inn exterior" loading="lazy" decoding="async" width="1600" height="1067" />
            <div className="about-chip">
              <b>24/7</b>
              <span>Front desk</span>
            </div>
          </div>

          <div className="reveal">
            <h2 className="section-title">A comfortable stay in Fort Pierce</h2>
            <p className="lead">
              <b>Comfortable accommodations.</b> Crossroads Inn offers air-conditioned rooms with private bathrooms,
              walk-in showers and free WiFi. Each room includes a refrigerator, microwave, work desk and TV.
            </p>
            <p className="lead">
              <b>Convenient facilities.</b> Enjoy a 24-hour front desk, daily housekeeping and free on-site private
              parking.
            </p>
            <p className="lead">
              <b>Local attractions.</b> Fort Pierce City Marina is 9 miles away, Fort Pierce Inlet State Park 15 miles,
              and the Vero Beach Museum of Art 31 miles. Vero Beach Municipal Airport is 28 miles away.
            </p>

            <ul className="check-grid">
              {highlights.map((h) => (
                <li key={h}><IconCheck /> {h}</li>
              ))}
            </ul>
            <Link to="/room" className="btn btn-primary">View Rooms</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="section-title">Discover Our Rooms</h2>
            <p className="section-sub">Simple, clean and comfortable. Pick the room that suits your trip.</p>
          </div>
          <div className="room-grid reveal">
            {rooms.slice(0, 3).map((r) => <RoomCard key={r.id} room={r} />)}
          </div>
          <div className="center mt-40">
            <Link to="/room" className="btn btn-outline btn-lg">View All Rooms</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <h2 className="section-title">Property Surroundings</h2>
          </div>
          <div className="around-grid">
            {surroundings.map(({ Icon, title, items }) => (
              <div className="around-card reveal" key={title}>
                <div className="around-head">
                  <Icon size={36} />
                  <h3>{title}</h3>
                </div>
                <ul>
                  {items.map(([name, dist]) => (
                    <li key={name}><span>{name}</span><em>{dist}</em></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Ready for a comfortable stay?</h2>
            <p>Book directly and get the best available rate.</p>
          </div>
          <a className="btn btn-light btn-lg" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Now</a>
        </div>
      </section>
    </>
  )
}
