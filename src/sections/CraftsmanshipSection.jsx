import { useLayoutEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'framer-motion'
import artisanImage from '../assets/craftsmanship-artisan.webp'
import pourImage from '../assets/craftsmanship-pour.webp'
import './CraftsmanshipSection.css'

gsap.registerPlugin(ScrollTrigger)

export default function CraftsmanshipSection() {
  const sectionRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    if (!sectionRef.current || reducedMotion) return undefined

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: '.craftsmanship-copy',
            start: 'top 76%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        })
        .fromTo(
          '.craftsmanship-eyebrow, .craftsmanship-title, .craftsmanship-paragraph, .craftsmanship-cta, .craftsmanship-signoff',
          { y: 22, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.12 },
        )
        .fromTo(
          '.craftsmanship-rule',
          { scaleY: 0 },
          { scaleY: 1, duration: 0.85, ease: 'power2.inOut' },
          '<0.12',
        )

      gsap.fromTo(
        '.craftsmanship-image-main',
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.craftsmanship-visual',
            start: 'top 76%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        '.craftsmanship-image-detail',
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.craftsmanship-visual',
            start: 'top 68%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        '.craftsmanship-image-main img',
        { yPercent: -2 },
        {
          yPercent: 2,
          ease: 'none',
          scrollTrigger: {
            trigger: '.craftsmanship-visual',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      )
    }, sectionRef)

    return () => context.revert()
  }, [reducedMotion])

  return (
    <section
      className="craftsmanship-section"
      id="story"
      ref={sectionRef}
      aria-labelledby="craftsmanship-title"
    >
      <div className="craftsmanship-inner">
        <div className="craftsmanship-layout">
          <div className="craftsmanship-visual" aria-label="Chocolate made by hand in the atelier">
            <figure className="craftsmanship-image-main">
              <img
                src={artisanImage}
                alt="A chocolatier hand-finishing chocolate on a wooden atelier table"
                loading="lazy"
                decoding="async"
                width="1100"
                height="1450"
              />
              <figcaption className="craftsmanship-image-caption">
                <span>THE ATELIER</span>
                <span>48°51&apos; N · 2°21&apos; E</span>
              </figcaption>
            </figure>

            <figure className="craftsmanship-image-detail">
              <img
                src={pourImage}
                alt="A ribbon of dark chocolate poured slowly into a glass bowl"
                loading="lazy"
                decoding="async"
                width="760"
                height="900"
              />
              <figcaption>THE PERFECT TEMPER</figcaption>
            </figure>

            <span className="craftsmanship-visual-index" aria-hidden="true">
              FIG. 01
            </span>
          </div>

          <div className="craftsmanship-copy">
            <p className="craftsmanship-eyebrow">
              <span aria-hidden="true" />
              OUR PHILOSOPHY
            </p>

            <h2 className="craftsmanship-title" id="craftsmanship-title">
              Where Passion
              <br />
              Becomes <em>Perfection.</em>
            </h2>

            <p className="craftsmanship-paragraph craftsmanship-paragraph--lead">
              At MAISON NOIR, chocolate is more than an indulgence. It is an art form. Every
              creation begins with carefully selected ingredients, refined techniques and an
              uncompromising passion for extraordinary flavour.
            </p>

            <p className="craftsmanship-paragraph craftsmanship-paragraph--secondary">
              From the first delicate temper to the final golden detail, every moment is devoted to
              creating something unforgettable.
            </p>

            <div className="craftsmanship-intention">
              <span className="craftsmanship-rule" aria-hidden="true" />
              <span>CRAFTED WITH INTENTION</span>
            </div>

            <a className="craftsmanship-cta" href="#story">
              <span>DISCOVER OUR STORY</span>
              <ArrowRight size={16} strokeWidth={1.3} aria-hidden="true" />
            </a>

            <p className="craftsmanship-signoff">
              <span>MAISON NOIR</span>
              <span>THE ART OF THE EXTRAORDINARY</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
