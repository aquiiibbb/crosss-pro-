import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MdFavorite, MdFavoriteBorder } from 'react-icons/md'
import { IconPeople, IconRuler } from '../icons'
import { BOOKING_URL } from '../rooms'
import { thumb } from '../assets'

export default function RoomCard({ room, eager = false }) {
  const [liked, setLiked] = useState(false)
  const to = `/page${room.id}`

  return (
    <article className="room-card">
      <Link to={to} className="room-media" aria-label={`View ${room.name}`}>
        <img
          src={thumb(room.cover)}
          alt={room.name}
          width="720"
          height="480"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
        {room.featured && <span className="badge-featured">Featured</span>}
      </Link>
      <button
        className={`fav-btn ${liked ? 'on' : ''}`}
        onClick={() => setLiked((v) => !v)}
        aria-label={liked ? 'Remove from favourites' : 'Save to favourites'}
        aria-pressed={liked}
      >
        {liked ? <MdFavorite /> : <MdFavoriteBorder />}
      </button>

      <div className="room-body">
        <h3 className="room-name">
          <Link to={to}>{room.name.trim()}</Link>
        </h3>
        <p className="room-summary">{room.summary}</p>

        <div className="room-facts">
          <div>
            <IconRuler size={34} />
            <span>
              <small>Area</small>
              <b>{room.area} m²</b>
            </span>
          </div>
          <div>
            <IconPeople size={34} />
            <span>
              <small>Guests</small>
              <b>{room.guests}</b>
            </span>
          </div>
        </div>

        <div className="room-actions">
          <Link to={to} className="btn btn-outline">Details</Link>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book now</a>
        </div>
      </div>
    </article>
  )
}
