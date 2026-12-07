import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { gsap } from 'gsap'
import { useReducedMotion } from 'framer-motion'
import launcherImage from '../assets/Launcher-transparent.png'
import SiteNavigation from '../components/SiteNavigation.jsx'
import './HeroSection.css'

export default function HeroSection() {
  const heroRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const [imageStatus, setImageStatus] = useState('loading')

  const handleImageError = () => {
    console.error('The MAISON NOIR hero image could not be loaded.')
    setImageStatus('failed')
  }

  useLayoutEffect(() => {
    if (!heroRef.current || reducedMotion) return undefined

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })

      intro
        .fromTo('.site-header', { y: -18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9 })
        .fromTo('.hero-eyebrow', { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65 }, '-=0.48')
        .fromTo(
          '.hero-title-line',
          { y: 16, rotate: 1.5, autoAlpha: 0 },
          { y: 0, rotate: 0, autoAlpha: 1, duration: 0.92, stagger: 0.14 },
          '-=0.38',
        )
        .fromTo(
          '.hero-description, .hero-actions',
          { y: 14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12 },
          '-=0.5',
        )
        .fromTo('.hero-visual', { scale: 0.93, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.35 }, '-=1.15')
        .fromTo('.hero-side-label, .scroll-cue', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.65 }, '-=0.7')
    }, heroRef)

    return () => context.revert()
  }, [reducedMotion])

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <SiteNavigation />

      <div className="hero-main">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="eyebrow-rule" />
            THE ART OF FINE CHOCOLATE
          </p>

          <h1 className="hero-title">
            <span className="title-line-mask">
              <span className="hero-title-line">Indulge in</span>
            </span>
            <span className="title-line-mask">
              <span className="hero-title-line">
                the <em>Extraordinary.</em>
              </span>
            </span>
          </h1>

          <p className="hero-description">
            An exquisite journey through handcrafted chocolate, timeless flavours and extraordinary
            craftsmanship.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#collection">
              <span>EXPLORE OUR COLLECTION</span>
              <ArrowRight size={16} strokeWidth={1.4} aria-hidden="true" />
            </a>
            <a className="story-link" href="#story">
              DISCOVER OUR STORY
              <span className="story-link-rule" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className={`scene-glow${imageStatus === 'ready' ? ' is-ready' : ''}`} aria-hidden="true" />
          {imageStatus === 'failed' ? (
            <div className="scene-fallback" aria-hidden="true" />
          ) : (
            <img
              className={`hero-image${imageStatus === 'ready' ? ' is-loaded' : ''}`}
              src={launcherImage}
              alt="A dramatic splash of coffee surrounded by roasted coffee beans"
              onLoad={() => setImageStatus('ready')}
              onError={handleImageError}
            />
          )}
          {imageStatus === 'loading' && <span className="scene-loading" aria-hidden="true" />}
        </div>
      </div>

      <div className="hero-side-label" aria-hidden="true">
        <span />
        HANDCRAFTED WITH PASSION
      </div>

      <a className="scroll-cue" href="#collection">
        <span>SCROLL TO DISCOVER</span>
        <span className="scroll-cue-icon">
          <ArrowDown size={14} strokeWidth={1.3} aria-hidden="true" />
        </span>
      </a>
    </section>
  )
}
