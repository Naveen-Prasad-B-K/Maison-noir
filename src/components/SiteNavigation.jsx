import { useEffect, useRef, useState } from 'react'

const links = [
  { label: 'HOME', href: '#home' },
  { label: 'COLLECTION', href: '#collection' },
  { label: 'OUR STORY', href: '#story' },
]

export default function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const menuToggleRef = useRef(null)

  function closeMenu() {
    setMenuOpen(false)
  }

  useEffect(() => {
    if (!menuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuToggleRef.current?.focus()
    }
    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [menuOpen])

  return (
    <header className="site-header" ref={headerRef}>
      <a className="wordmark" href="#home" aria-label="Maison Noir home" onClick={closeMenu}>
        <span className="wordmark-name">MAISON NOIR</span>
        <span className="wordmark-caption">CHOCOLATERIE · PARIS</span>
      </a>

      <nav className="primary-nav" aria-label="Main navigation">
        {links.map((link) => (
          <a className="nav-link" href={link.href} key={link.label} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
      </nav>

      <button
        className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
        ref={menuToggleRef}
        type="button"
        aria-expanded={menuOpen}
        aria-controls="menu-panel"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <span className="menu-toggle-label">{menuOpen ? 'CLOSE' : 'MENU'}</span>
        <span className="menu-icon" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      <nav
        className={`menu-panel${menuOpen ? ' is-open' : ''}`}
        id="menu-panel"
        aria-label="Expanded navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <span className="menu-panel-kicker">MAISON NOIR · PARIS</span>
        {links.map((link, index) => (
          <a href={link.href} key={link.label} onClick={closeMenu}>
            <span className="menu-panel-index">0{index + 1}</span>
            {link.label}
          </a>
        ))}
        <span className="menu-panel-note">CRAFTED SLOWLY. SAVOURED FULLY.</span>
      </nav>
    </header>
  )
}
