import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import atelierImage from '../assets/atelier-cafe-interior.webp'
import './LocationContact.css'

const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=12%20Rue%20du%20Chocolat%2C%20Paris%2C%20France'

export default function LocationContact() {
  const reducedMotion = useReducedMotion()
  const reveal = reducedMotion
    ? { initial: false, whileInView: undefined, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.18 },
        transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
      }

  return (
    <section
      className="location-contact-section"
      id="contact"
      aria-labelledby="location-contact-title"
    >
      <div className="location-contact-inner">
        <motion.header className="location-contact-header" {...reveal}>
          <p className="location-contact-eyebrow">
            <span aria-hidden="true" />
            VISIT OUR ATELIER
          </p>
          <h2 id="location-contact-title">
            Your Next Indulgence <em>Awaits.</em>
          </h2>
          <p className="location-contact-intro">
            Step into the world of MAISON NOIR and discover the art of extraordinary chocolate.
          </p>
        </motion.header>

        <div className="location-contact-layout">
          <motion.div
            className="location-contact-details"
            {...reveal}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <section className="location-info-block" aria-labelledby="location-address-heading">
              <h3 id="location-address-heading">
                <span>01</span>
                ADDRESS
              </h3>
              <address>
                <span>Maison Noir Atelier</span>
                12 Rue du Chocolat
                <br />
                Paris, France
              </address>
            </section>

            <section className="location-info-block" aria-labelledby="location-hours-heading">
              <h3 id="location-hours-heading">
                <span>02</span>
                OPENING HOURS
              </h3>
              <dl className="location-hours">
                <div>
                  <dt>Monday – Friday</dt>
                  <dd>9:00 AM – 8:00 PM</dd>
                </div>
                <div>
                  <dt>Saturday – Sunday</dt>
                  <dd>10:00 AM – 9:00 PM</dd>
                </div>
              </dl>
            </section>

            <section className="location-info-block" aria-labelledby="location-contact-heading">
              <h3 id="location-contact-heading">
                <span>03</span>
                CONTACT
              </h3>
              <div className="location-contact-links">
                <a href="mailto:hello@maisonnoir.example">hello@maisonnoir.example</a>
                <a href="tel:+33123456789">+33 1 23 45 67 89</a>
              </div>
            </section>

            <div className="location-contact-actions">
              <a
                className="location-action location-action--primary"
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Get Google Maps directions to the fictional Maison Noir demo address in Paris"
              >
                <span>GET DIRECTIONS</span>
                <ArrowUpRight size={16} strokeWidth={1.3} aria-hidden="true" />
              </a>
              <a className="location-action location-action--secondary" href="mailto:hello@maisonnoir.example">
                <span>CONTACT US</span>
                <ArrowRight size={15} strokeWidth={1.3} aria-hidden="true" />
              </a>
            </div>

            <p className="location-demo-disclaimer">
              MAISON NOIR IS A FICTIONAL PORTFOLIO BRAND. CONTACT DETAILS AND ADDRESS ARE DEMO
              CONTENT ONLY.
            </p>
          </motion.div>

          <motion.div
            className="location-visual"
            {...reveal}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <div
              className="location-map-panel"
              role="img"
              aria-label="Illustrative, not-to-scale placeholder map marking a fictional Paris location"
            >
              <span className="location-map-road location-map-road--diagonal" aria-hidden="true" />
              <span className="location-map-road location-map-road--crossing" aria-hidden="true" />
              <span className="location-map-road location-map-road--vertical" aria-hidden="true" />
              <span className="location-map-block location-map-block--one" aria-hidden="true" />
              <span className="location-map-block location-map-block--two" aria-hidden="true" />
              <span className="location-map-block location-map-block--three" aria-hidden="true" />
              <span className="location-map-block location-map-block--four" aria-hidden="true" />
              <span className="location-map-block location-map-block--five" aria-hidden="true" />
              <span className="location-map-block location-map-block--six" aria-hidden="true" />

              <span className="location-map-label location-map-label--top">
                PARIS · FICTIONAL LOCATION
              </span>
              <span className="location-map-label location-map-label--side">
                ILLUSTRATIVE MAP · NOT TO SCALE
              </span>

              <span className="location-map-pin" aria-hidden="true">
                <MapPin size={22} strokeWidth={1.3} />
                <span />
              </span>

              <span className="location-map-address" aria-hidden="true">
                12 RUE DU CHOCOLAT
              </span>
            </div>

            <figure className="location-photo">
              <img
                src={atelierImage}
                alt="Atmospheric dining interior with dark timber, intimate seating and warm pendant lighting"
                loading="lazy"
                decoding="async"
                width="1200"
                height="900"
              />
              <span className="location-photo-frame" aria-hidden="true" />
              <figcaption>
                <span>AN ATMOSPHERE TO IMAGINE</span>
                <span>MAISON NOIR · PARIS</span>
              </figcaption>
            </figure>

            <span className="location-visual-index" aria-hidden="true">
              FIG. 02
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
