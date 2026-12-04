import { useState } from 'react'
import { MdKeyboardArrowDown } from 'react-icons/md'
import PageHero from '../components/PageHero'
import { IconPin, IconPhone, IconMail, IconClock } from '../icons'

const faqs = [
  { q: 'What type of room can I book at Crossroads Inn?', a: 'We offer King rooms and Double rooms (1 or 2 beds), including rooms with disability access.' },
  { q: 'How much does it cost to stay at Crossroads Inn?', a: 'Prices vary depending on your dates and the hotel policy. Enter your dates on the booking page to see the exact price.' },
  { q: 'What are the check-in and check-out times?', a: 'Check-in is from 3:00 PM and check-out is until 11:00 AM.' },
  { q: 'How far is Crossroads Inn from the centre of Fort Pierce?', a: 'Crossroads Inn is about 8 km from the centre of Fort Pierce.' },
]

function Faq({ item }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq ${open ? 'open' : ''}`}>
      <button onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>{item.q}</span>
        <MdKeyboardArrowDown />
      </button>
      {open && <p>{item.a}</p>}
    </div>
  )
}

const info = [
  { Icon: IconPin, label: 'Address', value: '7050 Okeechobee Rd, Fort Pierce, FL 34945, USA' },
  { Icon: IconPhone, label: 'Phone', value: '+1 772 465 8600', href: 'tel:+17724658600' },
  { Icon: IconMail, label: 'Email', value: 'crossroadsinnflorida@gmail.com', href: 'mailto:crossroadsinnflorida@gmail.com' },
  { Icon: IconClock, label: 'Reception hours', value: '24/7 available' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  // Opens the visitor's email app with the message filled in.
  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `Name: ${f.get('name')}\nPhone: ${f.get('phone')}\nEmail: ${f.get('email')}\n\n${f.get('message')}`
    window.location.href = `mailto:crossroadsinnflorida@gmail.com?subject=${encodeURIComponent(f.get('subject') || 'Enquiry from website')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <PageHero image="reception" title="Contact Us" text="" />

      <section className="section">
        <div className="container contact-grid">
          <form className="contact-form" onSubmit={submit}>
            <h2 className="section-title">Send us a message</h2>
            <div className="form-row">
              <input name="name" type="text" placeholder="Your name" required />
              <input name="email" type="email" placeholder="Email address" required />
            </div>
            <div className="form-row">
              <input name="phone" type="tel" placeholder="Phone number" />
              <input name="subject" type="text" placeholder="Subject" />
            </div>
            <textarea name="message" rows="6" placeholder="Write a message" required />
            <button type="submit" className="btn btn-primary btn-lg">Send message</button>
            {sent && <p className="form-note">Your email app should open with the message ready to send.</p>}
          </form>

          <div className="info-card">
            <h3>Reach us</h3>
            {info.map(({ Icon, label, value, href }) => (
              <div className="info-row" key={label}>
                <Icon size={48} />
                <div>
                  <small>{label}</small>
                  {href ? <a href={href}>{value}</a> : <p>{value}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container narrow">
          <div className="section-head">
            <h2 className="section-title">Frequently asked questions</h2>
          </div>
          {faqs.map((f) => <Faq key={f.q} item={f} />)}
        </div>
      </section>

      <section className="map-wrap">
        <iframe
          title="Crossroads Inn on the map"
          src="https://maps.google.com/maps?q=7050%20Okeechobee%20Rd,%20Fort%20Pierce,%20FL%2034945,%20USA&t=&z=15&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </>
  )
}
