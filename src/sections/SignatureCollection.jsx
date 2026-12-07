import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { addOutsideDialogDismissal } from '../components/dialogInteractions.js'
import noirEclatImage from '../assets/noir-eclat.webp'
import goldenVelvetImage from '../assets/golden-velvet.webp'
import midnightTruffleImage from '../assets/midnight-truffle.webp'
import './SignatureCollection.css'

const products = [
  {
    id: 'noir-eclat',
    name: 'NOIR ÉCLAT',
    description: 'Rich dark chocolate mousse with a delicate gold finish.',
    price: '₹450',
    image: noirEclatImage,
    imageAlt: 'Glossy dark chocolate mousse served on a charcoal plate',
    note: 'DARK CHOCOLATE · GOLD FINISH',
  },
  {
    id: 'golden-velvet',
    name: 'GOLDEN VELVET',
    description: 'Silky chocolate praline with a luxurious hazelnut heart.',
    price: '₹380',
    image: goldenVelvetImage,
    imageAlt: 'Dark chocolate and a toasted hazelnut, photographed in warm low light',
    note: 'PRALINE · TOASTED HAZELNUT',
  },
  {
    id: 'midnight-truffle',
    name: 'MIDNIGHT TRUFFLE',
    description: 'Intense Belgian dark chocolate with a smooth ganache centre.',
    price: '₹320',
    image: midnightTruffleImage,
    imageAlt: 'Hand-finished chocolate truffles dusted with cocoa',
    note: 'BELGIAN CACAO · SILK GANACHE',
  },
]

function ProductCard({ product, index, reducedMotion, onViewDetails }) {
  const cardMotion = reducedMotion
    ? { initial: false, whileInView: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
      }

  return (
    <motion.article
      className={`collection-card collection-card--${product.id}`}
      {...cardMotion}
      whileHover={reducedMotion ? undefined : { y: -5 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reducedMotion ? 0 : 0.72,
        delay: reducedMotion ? 0 : index * 0.12,
        ease: [0.2, 0.7, 0.2, 1],
      }}
      aria-labelledby={`${product.id}-title`}
    >
      <div className="collection-card-visual">
        <img
          className="collection-card-image"
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          decoding="async"
          width="900"
          height="1125"
        />
        <div className="collection-card-shade" aria-hidden="true" />
        <div className="collection-card-meta">
          <span>NO. 0{index + 1}</span>
          <span className="collection-card-meta-rule" />
          <span>MAISON SIGNATURE</span>
        </div>
        <span className="collection-card-note">{product.note}</span>
        <span className="collection-card-corner" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={1.2} />
        </span>
      </div>

      <div className="collection-card-copy">
        <div className="collection-card-heading">
          <h3 id={`${product.id}-title`}>{product.name}</h3>
          <span className="collection-card-price">{product.price}</span>
        </div>
        <p className="collection-card-description">{product.description}</p>
        <button
          className="collection-card-details"
          type="button"
          onClick={() => onViewDetails(product)}
          aria-label={`View details for ${product.name}`}
          aria-haspopup="dialog"
        >
          <span>VIEW DETAILS</span>
          <ArrowUpRight size={15} strokeWidth={1.3} aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  )
}

function ProductDetailsDialog({ product, onClose }) {
  const dialogRef = useRef(null)

  function closeDialog() {
    dialogRef.current?.close()
    onClose()
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    dialog.showModal()
    dialog.querySelector('.product-dialog-close')?.focus()
    const removeOutsideDismissal = addOutsideDialogDismissal(dialog, closeDialog)

    return () => {
      removeOutsideDismissal()
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      className="product-dialog"
      ref={dialogRef}
      aria-labelledby="product-dialog-title"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          closeDialog()
        }
      }}
      onCancel={(event) => {
        event.preventDefault()
        closeDialog()
      }}
    >
      <div className="product-dialog-panel">
        <button
          className="product-dialog-close"
          type="button"
          onClick={closeDialog}
          aria-label="Close product details"
        >
          <X size={18} strokeWidth={1.2} />
        </button>
        <img className="product-dialog-image" src={product.image} alt={product.imageAlt} />
        <div className="product-dialog-copy">
          <span className="product-dialog-kicker">MAISON NOIR · SIGNATURE NO. 0{products.indexOf(product) + 1}</span>
          <h2 id="product-dialog-title">{product.name}</h2>
          <p>{product.description}</p>
          <span className="product-dialog-note">{product.note}</span>
          <span className="product-dialog-price">{product.price}</span>
        </div>
      </div>
    </dialog>
  )
}

export default function SignatureCollection() {
  const reducedMotion = useReducedMotion()
  const [activeProduct, setActiveProduct] = useState(null)

  return (
    <section
      className="signature-collection"
      id="collection"
      aria-labelledby="collection-title"
    >
      <div className="collection-inner">
        <motion.div
          className="collection-intro"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reducedMotion ? 0 : 0.8, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="collection-topline">
            <p className="collection-eyebrow">
              <span className="collection-eyebrow-mark" aria-hidden="true" />
              THE MAISON NOIR COLLECTION
            </p>
            <p className="collection-edition">
              <span>COLLECTION NO.</span>
              <span>001</span>
            </p>
          </div>

          <div className="collection-heading-row">
            <h2 className="collection-title" id="collection-title">
              A Symphony of <em>Flavours.</em>
            </h2>
            <a className="collection-explore" href="#collection-products">
              <span>DISCOVER OUR CREATIONS</span>
              <ArrowRight size={17} strokeWidth={1.25} aria-hidden="true" />
            </a>
          </div>
          <p className="collection-introduction">
            Discover our signature creations, where exceptional ingredients meet the art of fine
            chocolate.
          </p>
        </motion.div>

        <div className="collection-divider" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>

        <div className="collection-grid" id="collection-products">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              reducedMotion={Boolean(reducedMotion)}
              onViewDetails={setActiveProduct}
            />
          ))}
        </div>

        <div className="collection-footer">
          <p className="collection-footnote">HAND-FINISHED IN SMALL BATCHES · PARIS</p>
        </div>
      </div>

      {activeProduct && (
        <ProductDetailsDialog
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
        />
      )}
    </section>
  )
}
