import PageHero from '../components/PageHero'
import RoomCard from '../components/RoomCard'
import useReveal from '../components/useReveal'
import { rooms, BOOKING_URL } from '../rooms'
import { img } from '../assets'

export default function Rooms() {
  useReveal()
  return (
    <>
      <PageHero image="s" title="Our Rooms" text="" />

      <section className="section">
        <div className="container">
          <div className="room-grid">
            {rooms.map((r, i) => <RoomCard key={r.id} room={r} eager={i < 3} />)}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container about-grid">
          <figure className="media-caption reveal">
            <img src={img('reception')} alt="Crossroads Inn reception" loading="lazy" decoding="async" width="1536" height="1024" />
            <figcaption>Designed to provide a relaxing and practical stay for every guest.</figcaption>
          </figure>
          <div className="reveal">
            <h2 className="section-title">Comfortable Rooms for Every Stay</h2>
            <p className="tagline">Rooms designed for comfort, convenience, and a restful stay.</p>
            <p className="lead">
              All rooms at Crossroads Inn Hotel are thoughtfully equipped to ensure a comfortable stay. Guests enjoy
              en-suite bathrooms, free Wi-Fi, flat-screen TVs, tea and coffee facilities, fresh towels, and
              complimentary toiletries.
            </p>
            <p className="lead">
              Whether you are visiting for business, working locally, or exploring Fort Pierce, our rooms provide a
              quiet and convenient base.
            </p>
            <a className="btn btn-primary btn-lg btn-block btn-book" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Now</a>
          </div>
        </div>
      </section>
    </>
  )
}
