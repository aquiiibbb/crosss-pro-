import PageHero from '../components/PageHero'
import useReveal from '../components/useReveal'
import {
  IconFork, IconBath, IconBed, IconFridge, IconSofa, IconTv, IconWifi, IconParking, IconShield,
  IconAccess, IconSnow, IconNoSmoke, IconBroom, IconCamera, IconGlobe, IconKey, IconClock,
} from '../icons'

const featured = [
  { Icon: IconParking, title: 'Great for your stay', text: 'Parking, private bathroom, air conditioning, bath, free WiFi, flat-screen TV, facilities for disabled guests and non-smoking rooms.' },
  { Icon: IconBath, title: 'Bathroom', text: 'Toilet paper, towels, bath or shower, private bathroom and toilet, with a lower bathroom sink available.' },
  { Icon: IconBed, title: 'Bedroom', text: 'Quality linen provided for a comfortable and restful sleep throughout your stay.' },
  { Icon: IconFridge, title: 'Kitchen', text: 'Microwave and refrigerator available to prepare and store food during your stay.' },
  { Icon: IconSofa, title: 'Living Area', text: 'A comfortable desk area for work or personal use, right in your room.' },
  { Icon: IconTv, title: 'Media & Technology', text: 'Cable channels and telephone services for entertainment and communication.' },
  { Icon: IconWifi, title: 'Internet', text: 'WiFi is available in all areas and is free of charge for all guests.' },
  { Icon: IconParking, title: 'Parking', text: 'Free private parking on site. No reservation needed.' },
  { Icon: IconShield, title: 'Safety & Security', text: 'Fire extinguishers, CCTV outside the property and in common areas, and smoke alarms.' },
]

const features = [
  { title: 'Great for your stay', Icon: IconParking, items: ['Parking', 'Private bathroom', 'Air conditioning', 'Bath', 'Free WiFi', 'Flat-screen TV', 'Free parking', 'Facilities for disabled guests', 'Private parking', 'Non-smoking rooms'] },
  { title: 'Bathroom', Icon: IconBath, items: ['Toilet paper', 'Towels', 'Bath or shower', 'Private bathroom', 'Toilet'] },
  { title: 'Bedroom, Kitchen & Living', Icon: IconBed, items: ['Linen', 'Microwave', 'Refrigerator', 'Desk'] },
  { title: 'Media & Technology', Icon: IconTv, items: ['Flat-screen TV', 'Cable channels', 'Telephone', 'Free WiFi in all areas'] },
  { title: 'Services', Icon: IconBroom, items: ['Daily housekeeping', 'Vending machine (drinks)', 'Wake-up service', '24-hour front desk', 'Invoice provided'] },
  { title: 'Safety & Security', Icon: IconCamera, items: ['Fire extinguishers', 'CCTV outside property', 'CCTV in common areas', 'Smoke alarms'] },
  { title: 'General', Icon: IconSnow, items: ['Air conditioning', 'Carpeted', 'Heating', 'Non-smoking rooms'] },
  { title: 'Accessibility', Icon: IconAccess, items: ['Lower bathroom sink', 'Toilet with grab rails', 'Wheelchair accessible', 'Facilities for disabled guests'] },
  { title: 'Languages spoken', Icon: IconGlobe, items: ['English'] },
]

export default function Amenities() {
  useReveal()
  return (
    <>
      <PageHero image="singleside" title="Amenities" />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Featured Amenities</h2>
          </div>
          <div className="amen-grid">
            {featured.map(({ Icon, title, text }) => (
              <div className="amen-card reveal" key={title}>
                <Icon size={64} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Features</h2>
          </div>
          <div className="feat-grid">
            {features.map(({ title, Icon, items }) => (
              <div className="feat-card reveal" key={title}>
                <div className="feat-head"><Icon size={32} /><h3>{title}</h3></div>
                <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
