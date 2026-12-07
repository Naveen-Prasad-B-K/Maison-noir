import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Camera, Pin, ThumbsUp } from 'lucide-react'
import './Footer.css'

const socialLinks = [
  {
    label: 'INSTAGRAM',
    icon: Camera,
    href: 'https://example.com/?social=instagram-placeholder',
  },
  {
    label: 'PINTEREST',
    icon: Pin,
    href: 'https://example.com/?social=pinterest-placeholder',
  },
  {
    label: 'FACEBOOK',
    icon: ThumbsUp,
    href: 'https://example.com/?social=facebook-placeholder',
  },
]

export default function Footer() {
  const reducedMotion = useReducedMotion()
  const [email, setEmail] = useState('')
  const [newsletterStatus, setNewsletterStatus] = useState('idle')

  const handleNewsletterSubmit = (event) => {
    event.preventDefault()

    const emailInput = event.currentTarget.elements.namedItem('newsletter-email')
    if (!emailInput.checkValidity()) {
      setNewsletterStatus('error')
      emailInput.focus()
      return
    }

    setEmail('')
    setNewsletterStatus('success')
  }

  return (
    <motion.footer
      className="site-footer"
      aria-label="MAISON NOIR site footer"
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: reducedMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="site-footer-inner">
        <div className="footer-prelude">
          <span>THE ART OF FINE CHOCOLATE</span>
          <span>FICTIONAL PORTFOLIO BRAND</span>
        </div>

        <div className="footer-brand">
          <motion.p
            className="footer-wordmark"
            aria-label="MAISON NOIR"
            initial={reducedMotion ? false : { clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: reducedMotion ? 0 : 1, ease: [0.76, 0, 0.24, 1] }}
          >
            MAISON NOIR
          </motion.p>
          <div className="footer-brand-caption">
            <p className="footer-tagline">THE ART OF FINE CHOCOLATE.</p>
            <p className="footer-brand-description">
              Crafted with passion. Created to be remembered.
            </p>
          </div>
        </div>

        <div className="footer-divider" aria-hidden="true" />

        <div className="footer-content-grid">
          <nav className="footer-column footer-navigation" aria-label="Footer navigation">
            <h2>EXPLORE</h2>
            <ul>
              <li><a href="#home">HOME</a></li>
              <li><a href="#collection">COLLECTION</a></li>
              <li><a href="#story">OUR STORY</a></li>
              <li><a href="#menu">MENU</a></li>
              <li><a href="#contact">CONTACT</a></li>
            </ul>
          </nav>

          <div className="footer-column footer-contact">
            <h2>CONTACT</h2>
            <address>
              <a href="mailto:hello@maisonnoir.example">hello@maisonnoir.example</a>
              <a href="tel:+33123456789">+33 1 23 45 67 89</a>
              <span>Paris, France</span>
            </address>
            <p>FICTIONAL DEMO DETAILS</p>
          </div>

          <div className="footer-column footer-social">
            <h2>FOLLOW THE ART</h2>
            <ul>
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${label} placeholder link`}
                    title="Placeholder destination for this fictional brand"
                  >
                    <Icon size={15} strokeWidth={1.4} aria-hidden="true" />
                    <span>{label}</span>
                    <span className="footer-social-demo">PLACEHOLDER</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column footer-newsletter">
            <h2>A Taste of Something Extraordinary.</h2>
            <p className="footer-newsletter-intro">
              An occasional note from our world of chocolate.
            </p>
            <form
              className="footer-newsletter-form"
              onSubmit={handleNewsletterSubmit}
              noValidate
            >
              <label htmlFor="footer-newsletter-email">EMAIL ADDRESS</label>
              <div className="footer-newsletter-control">
                <input
                  id="footer-newsletter-email"
                  name="newsletter-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setNewsletterStatus('idle')
                  }}
                  required
                  aria-invalid={newsletterStatus === 'error'}
                  aria-describedby="footer-newsletter-feedback"
                />
                <button type="submit">
                  <span>SUBSCRIBE</span>
                  <ArrowRight size={15} strokeWidth={1.3} aria-hidden="true" />
                </button>
              </div>
              <p
                className={`footer-newsletter-feedback footer-newsletter-feedback--${newsletterStatus}`}
                id="footer-newsletter-feedback"
                role={newsletterStatus === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                aria-atomic="true"
              >
                {newsletterStatus === 'error'
                  ? 'Please enter a valid email address.'
                  : newsletterStatus === 'success'
                    ? 'Thank you. This demo form is validated locally; no subscription was sent or stored.'
                    : ''}
              </p>
            </form>
            <p className="footer-newsletter-demo">
              DEMO FORM ONLY · EMAILS ARE NEVER SENT OR STORED
            </p>
          </div>
        </div>

        <div className="footer-demo-note">
          All contact details are fictional. Social and legal destinations are placeholders.
        </div>

        <div className="footer-bottom">
          <p>© 2026 MAISON NOIR. ALL RIGHTS RESERVED.</p>
          <nav aria-label="Legal links">
            <a
              href="https://example.com/?document=privacy-policy-placeholder"
              target="_blank"
              rel="noreferrer"
              aria-label="Privacy policy demo placeholder link"
              title="Placeholder destination; no policy document is published"
            >
              PRIVACY POLICY
            </a>
            <a
              href="https://example.com/?document=terms-placeholder"
              target="_blank"
              rel="noreferrer"
              aria-label="Terms and conditions demo placeholder link"
              title="Placeholder destination; no terms document is published"
            >
              TERMS &amp; CONDITIONS
            </a>
          </nav>
        </div>
      </div>
    </motion.footer>
  )
}
