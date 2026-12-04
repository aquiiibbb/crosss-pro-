import { Link } from 'react-router-dom'
import { IconPin, IconMail, IconPhone, IconClock } from '../icons'
import { BOOKING_URL } from '../rooms'
import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-col footer-brand">
          <img src={logo} alt="Crossroads Inn" width="150" height="67" loading="lazy" />
          <p>
            Crossroads Inn is near Fort Pierce City Marina (9 miles), Inlet State Park (15 miles), and Vero Beach
            Airport (28 miles).
          </p>
          <a className="btn btn-primary btn-sm" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            Book Your Stay
          </a>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/room">Rooms</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/amenities">Amenities</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact</h3>
          <ul className="footer-contact">
            <li>
              <IconPin size={32} />
              <div>
                <strong>Location</strong>
                <span>7050 Okeechobee Rd, Fort Pierce, FL 34945, USA</span>
              </div>
            </li>
            <li>
              <IconMail size={32} />
              <div>
                <strong>Email</strong>
                <a href="mailto:crossroadsinnflorida@gmail.com">crossroadsinnflorida@gmail.com</a>
              </div>
            </li>
            <li>
              <IconPhone size={32} />
              <div>
                <strong>Call Anytime</strong>
                <a href="tel:+17724658600">+1 772 465 8600</a>
              </div>
            </li>
            <li>
              <IconClock size={32} />
              <div>
                <strong>Front Desk</strong>
                <span>Open 24 hours, 7 days a week</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Crossroads Inn Hotel. All rights reserved.</span>
      </div>
    </footer>
  )
}
