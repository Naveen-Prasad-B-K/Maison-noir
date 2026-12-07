import { motion, useReducedMotion } from 'framer-motion'
import { Star } from 'lucide-react'
import './TestimonialsSection.css'

const testimonials = [
  {
    quote: "The finest chocolate experience I've ever had. Every bite feels beautifully crafted.",
    name: 'ALEXANDRA M.',
    role: 'CHOCOLATE ENTHUSIAST',
  },
  {
    quote: 'An extraordinary combination of flavour, texture and presentation. Absolutely unforgettable.',
    name: 'DANIEL R.',
    role: 'REGULAR GUEST',
  },
  {
    quote: 'From the elegant presentation to the exceptional taste, everything feels truly special.',
    name: 'SOPHIA L.',
    role: 'DESSERT LOVER',
  },
]

function TestimonialCard({ testimonial, index, reducedMotion }) {
  return (
    <motion.article
      className="testimonial-card"
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: reducedMotion ? 0 : 0.72,
        delay: reducedMotion ? 0 : index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reducedMotion ? undefined : { y: -7, transition: { duration: 0.25 } }}
      aria-label={`Fictional testimonial from ${testimonial.name}`}
    >
      <div className="testimonial-card-topline">
        <span className="testimonial-index">NOTE NO. 0{index + 1}</span>
        <span
          className="testimonial-rating"
          role="img"
          aria-label="Sample rating: 5 out of 5 stars"
        >
          {Array.from({ length: 5 }, (_, starIndex) => (
            <Star
              key={starIndex}
              size={13}
              strokeWidth={1.2}
              fill="currentColor"
              aria-hidden="true"
            />
          ))}
        </span>
      </div>

      <motion.span
        className="testimonial-quote-mark"
        aria-hidden="true"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.82, y: 8 }}
        whileInView={{ opacity: 0.78, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : index * 0.12 + 0.16 }}
      >
        “
      </motion.span>

      <blockquote className="testimonial-quote">
        <p>{testimonial.quote}</p>
      </blockquote>

      <div className="testimonial-attribution">
        <span className="testimonial-monogram" aria-hidden="true">
          {testimonial.name.charAt(0)}
        </span>
        <div>
          <cite>{testimonial.name}</cite>
          <span className="testimonial-role">{testimonial.role}</span>
        </div>
      </div>
    </motion.article>
  )
}

export default function TestimonialsSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      className="testimonials-section"
      aria-labelledby="testimonials-title"
    >
      <div className="testimonials-inner">
        <header className="testimonials-header">
          <p className="testimonials-eyebrow">
            <span aria-hidden="true" />
            KIND WORDS
          </p>
          <h2 id="testimonials-title">
            An Experience Worth <em>Remembering.</em>
          </h2>
          <p className="testimonials-intro">
            Every creation leaves a lasting impression. Here is what our guests have to say.
          </p>
        </header>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={index}
              reducedMotion={Boolean(reducedMotion)}
            />
          ))}
        </div>

        <p className="testimonials-disclaimer" role="note">
          Fictional sample testimonials for portfolio demonstration only; these are not verified
          customer reviews.
        </p>
      </div>
    </section>
  )
}
