import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react'
import { addOutsideDialogDismissal } from '../components/dialogInteractions.js'
import { menuCategories, menuProducts } from '../data/menuData.js'
import './InteractiveMenu.css'

function ProductCard({ product, index, reducedMotion, onViewDetails }) {
  return (
    <motion.article
      className={`menu-card menu-card--${product.id}`}
      layout={reducedMotion ? false : 'position'}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? undefined : { opacity: 0, y: 10 }}
      transition={{
        duration: reducedMotion ? 0 : 0.48,
        delay: reducedMotion ? 0 : index * 0.045,
        ease: [0.2, 0.7, 0.2, 1],
      }}
      aria-labelledby={`${product.id}-title`}
    >
      <button
        className="menu-card-image-action"
        type="button"
        onClick={() => onViewDetails(product)}
        aria-label={`View details for ${product.name}`}
        aria-haspopup="dialog"
      >
        <span className="menu-card-image-frame">
          <img
            className="menu-card-image"
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            decoding="async"
            width="900"
            height="1125"
          />
          <span className="menu-card-image-shade" aria-hidden="true" />
          <span className="menu-card-index">NO. 0{menuProducts.indexOf(product) + 1}</span>
          <span className="menu-card-note">{product.note}</span>
          <span className="menu-card-open-icon" aria-hidden="true">
            <ArrowUpRight size={17} strokeWidth={1.2} />
          </span>
        </span>
      </button>

      <div className="menu-card-copy">
        <div className="menu-card-heading">
          <h3 id={`${product.id}-title`}>{product.name}</h3>
          <span className="menu-card-price">{product.price}</span>
        </div>
        <span className="menu-card-category">{product.category}</span>
        <p>{product.description}</p>
        <button
          className="menu-card-details"
          type="button"
          onClick={() => onViewDetails(product)}
          aria-label={`View details for ${product.name}`}
          aria-haspopup="dialog"
        >
          <span>VIEW DETAILS</span>
          <ArrowRight size={14} strokeWidth={1.25} aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  )
}

function ProductDetailsDialog({ product, isSelected, onAdd, onClose }) {
  const dialogRef = useRef(null)

  function closeDialog() {
    dialogRef.current?.close()
    onClose()
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    dialog.showModal()
    dialog.querySelector('.menu-dialog-close')?.focus()
    const removeOutsideDismissal = addOutsideDialogDismissal(dialog, closeDialog)

    return () => {
      removeOutsideDismissal()
      if (dialog.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      className="menu-product-dialog"
      ref={dialogRef}
      aria-labelledby="menu-dialog-title"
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
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog()
      }}
    >
      <div className="menu-dialog-panel">
        <button
          className="menu-dialog-close"
          type="button"
          onClick={closeDialog}
          aria-label="Close product details"
        >
          <X size={18} strokeWidth={1.2} />
        </button>

        <div className="menu-dialog-visual">
          <img
            src={product.image}
            alt={product.imageAlt}
            width="900"
            height="1125"
          />
          <span className="menu-dialog-visual-label">MAISON NOIR · {product.category}</span>
        </div>

        <div className="menu-dialog-copy">
          <p className="menu-dialog-kicker">A MAISON NOIR CREATION</p>
          <h2 id="menu-dialog-title">{product.name}</h2>
          <p className="menu-dialog-description">{product.description}</p>
          <p className="menu-dialog-note">{product.note}</p>
          <span className="menu-dialog-price">{product.price}</span>
          <button
            className={`menu-dialog-add${isSelected ? ' is-selected' : ''}`}
            type="button"
            onClick={() => {
              onAdd(product)
              dialogRef.current?.querySelector('.menu-dialog-close')?.focus()
            }}
            disabled={isSelected}
          >
            {isSelected ? (
              <>
                <Check size={15} strokeWidth={1.5} aria-hidden="true" />
                <span>ADDED TO SELECTION</span>
              </>
            ) : (
              <>
                <span>ADD TO SELECTION</span>
                <ArrowRight size={15} strokeWidth={1.3} aria-hidden="true" />
              </>
            )}
          </button>
          <span className="menu-dialog-status" aria-live="polite" aria-atomic="true">
            {isSelected ? `${product.name} added to your selection.` : ''}
          </span>
        </div>
      </div>
    </dialog>
  )
}

export default function InteractiveMenu() {
  const reducedMotion = useReducedMotion()
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeProduct, setActiveProduct] = useState(null)
  const [selectedProductIds, setSelectedProductIds] = useState(() => new Set())

  const visibleProducts =
    activeCategory === 'all'
      ? menuProducts
      : menuProducts.filter((product) => product.category === activeCategory)

  const addToSelection = (product) => {
    setSelectedProductIds((currentSelection) => {
      if (currentSelection.has(product.id)) return currentSelection
      return new Set(currentSelection).add(product.id)
    })
  }

  return (
    <section
      className="interactive-menu"
      id="menu"
      aria-labelledby="interactive-menu-title"
    >
      <div className="interactive-menu-inner">
        <div className="interactive-menu-intro">
          <div className="interactive-menu-topline">
            <p className="interactive-menu-eyebrow">
              <span aria-hidden="true" />
              A WORLD OF INDULGENCE
            </p>
            <p className="interactive-menu-selection" aria-live="polite" aria-atomic="true">
              <span>YOUR SELECTION</span>
              <span className="interactive-menu-selection-count">{selectedProductIds.size}</span>
            </p>
          </div>

          <div className="interactive-menu-heading-row">
            <h2 id="interactive-menu-title">
              Discover Our <em>Creations.</em>
            </h2>
            <p>
              Every creation tells a story of exceptional ingredients, thoughtful craftsmanship and
              unforgettable flavour.
            </p>
          </div>
        </div>

        <div className="interactive-menu-controls">
          <div className="interactive-menu-filters" role="group" aria-label="Filter menu by category">
            {menuCategories.map((category) => (
              <button
                className={`interactive-menu-filter${activeCategory === category.value ? ' is-active' : ''}`}
                key={category.value}
                type="button"
                aria-pressed={activeCategory === category.value}
                onClick={() => setActiveCategory(category.value)}
              >
                {category.label}
              </button>
            ))}
          </div>
          <span className="interactive-menu-result-count" aria-live="polite">
            {String(visibleProducts.length).padStart(2, '0')} CREATIONS
          </span>
        </div>

        <div className="interactive-menu-divider" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>

        <p className="interactive-menu-sr-status" role="status" aria-live="polite">
          Showing {visibleProducts.length} {activeCategory === 'all' ? 'creations' : activeCategory.toLowerCase()}.
        </p>

        <motion.div className="interactive-menu-grid" layout={!reducedMotion}>
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                reducedMotion={Boolean(reducedMotion)}
                onViewDetails={setActiveProduct}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="interactive-menu-footer" aria-hidden="true">
          <span>MAISON NOIR</span>
          <span>HAND-FINISHED IN SMALL BATCHES</span>
          <span>PARIS · EST. MMXII</span>
        </div>
      </div>

      {activeProduct && (
        <ProductDetailsDialog
          product={activeProduct}
          isSelected={selectedProductIds.has(activeProduct.id)}
          onAdd={addToSelection}
          onClose={() => setActiveProduct(null)}
        />
      )}
    </section>
  )
}
