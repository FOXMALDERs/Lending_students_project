import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Услуги', href: '#services' },
  { label: 'Обо мне', href: '#about' },
  { label: 'Проекты', href: '#portfolio' },
  { label: 'Процесс', href: '#process' },
  { label: 'Контакты', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <motion.header
      className={`header ${scrolled ? 'header--scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container header__inner">
        <a href="#" className="header__logo">
          <span className="header__logo-icon">&lt;/&gt;</span>
          <span>AI<span className="gradient-text">Dev</span></span>
        </a>

        <nav className="header__nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="header__link">
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-primary header__cta">
          Обсудить проект
        </a>

        <button
          className={`header__burger ${mobileOpen ? 'header__burger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Меню"
        >
          <span /><span /><span />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="header__mobile"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="header__mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn-primary"
              onClick={() => setMobileOpen(false)}
            >
              Обсудить проект
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 20px 0;
          transition: var(--transition);
        }
        .header--scrolled {
          background: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--color-border);
          padding: 12px 0;
        }
        .header__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .header__logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.4rem;
          font-weight: 800;
          letter-spacing: -0.5px;
        }
        .header__logo-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: var(--gradient-primary);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 700;
          color: white;
        }
        .header__nav {
          display: flex;
          align-items: center;
          gap: 32px;
        }
        .header__link {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--color-text-secondary);
          transition: var(--transition);
          position: relative;
        }
        .header__link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--gradient-primary);
          transition: var(--transition);
        }
        .header__link:hover {
          color: var(--color-text);
        }
        .header__link:hover::after {
          width: 100%;
        }
        .header__cta {
          padding: 10px 24px;
          font-size: 0.9rem;
        }
        .header__burger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          padding: 4px;
        }
        .header__burger span {
          display: block;
          width: 24px;
          height: 2px;
          background: var(--color-text);
          transition: var(--transition);
          transform-origin: center;
        }
        .header__burger--open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }
        .header__burger--open span:nth-child(2) {
          opacity: 0;
        }
        .header__burger--open span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }
        .header__mobile {
          display: none;
          position: fixed;
          inset: 0;
          top: 70px;
          background: rgba(15, 23, 42, 0.98);
          backdrop-filter: blur(20px);
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 32px;
          z-index: 999;
        }
        .header__mobile-link {
          font-size: 1.3rem;
          font-weight: 600;
          color: var(--color-text-secondary);
          transition: var(--transition);
        }
        .header__mobile-link:hover {
          color: var(--color-text);
        }
        @media (max-width: 768px) {
          .header__nav, .header__cta {
            display: none;
          }
          .header__burger {
            display: flex;
          }
          .header__mobile {
            display: flex;
          }
        }
      `}</style>
    </motion.header>
  )
}
