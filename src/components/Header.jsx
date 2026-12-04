import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { MdMenu, MdClose } from 'react-icons/md'
import { IconPin, IconPhone } from '../icons'
import { BOOKING_URL } from '../rooms'
import logo from '../assets/logo.png'

const links = [
  { to: '/', label: 'Home' },
  { to: '/room', label: 'Rooms' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="topbar">
        <div className="topbar-inner">
          <a
            className="topbar-item"
            href="https://maps.google.com/?q=7050+Okeechobee+Rd,+Fort+Pierce,+FL+34945,+USA"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconPin size={22} />
            7050 Okeechobee Rd, Fort Pierce, FL 34945, USA
          </a>
          <a className="topbar-item" href="tel:+17724658600">
            <IconPhone size={22} />
            +1 772 465 8600
          </a>
        </div>
      </div>

      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="brand" aria-label="Crossroads Inn home">
            <img src={logo} alt="Crossroads Inn" width="150" height="67" />
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <MdClose /> : <MdMenu />}
          </button>

          <div className={`nav-panel ${open ? 'open' : ''}`}>
            <ul className="nav-links">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <a className="btn btn-primary btn-nav" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book Now
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
