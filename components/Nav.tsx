'use client'

import { useState, useEffect, useRef } from 'react'
import { useI18n } from '@/lib/i18nContext'
import { useTheme } from '@/lib/themeContext'
import { Lang, langMeta } from '@/lib/i18n'

export default function Nav() {
  const { t, lang, setLang } = useI18n()
  const { theme, toggle } = useTheme()
  const [langOpen, setLangOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const navLinks = [
    { key: 'nav.courses', href: '#courses' },
    { key: 'nav.why', href: '#why-us' },
    { key: 'nav.instructors', href: '#instructors' },
    { key: 'nav.corporate', href: '#corporate' },
    { key: 'nav.contact', href: '#contact' },
  ]

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        background: scrolled
          ? 'color-mix(in srgb, var(--bg) 92%, transparent)'
          : 'color-mix(in srgb, var(--bg) 80%, transparent)',
        backdropFilter: 'blur(14px) saturate(140%)',
        WebkitBackdropFilter: 'blur(14px) saturate(140%)',
        borderBottom: '1px solid var(--border)',
        transition: 'background 0.4s var(--ease)',
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          padding: '0 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 76,
        }}
      >
        {/* Logo */}
        <a
          href="#top"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            fontFamily: 'var(--font-display)',
            fontSize: '1.25rem',
            fontWeight: 600,
            letterSpacing: '-0.01em',
          }}
        >
          <span style={{ color: 'var(--accent)', width: 32, height: 32, display: 'inline-flex' }}>
            <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
              <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.2" fill="none" />
              <circle cx="20" cy="20" r="13" stroke="currentColor" strokeWidth="1.2" fill="none" />
              <path d="M14 20 L18 24 L27 14" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>{t('brand')}</span>
        </a>

        {/* Desktop nav links */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
            fontSize: '0.9rem',
            fontWeight: 500,
          }}
          className="hidden-mobile"
        >
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="nav-link"
              style={{ opacity: 0.85, color: 'var(--text-primary)' }}
            >
              {t(link.key)}
            </a>
          ))}
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Lang switcher */}
          <div ref={langRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.85rem',
                fontWeight: 600,
                padding: '0.5rem 0.75rem',
                border: '1px solid var(--border-strong)',
                borderRadius: 4,
                background: 'none',
                color: 'var(--text-primary)',
                transition: 'border-color 0.2s var(--ease), background 0.2s var(--ease)',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = 'var(--bg-elevated)'
                ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--accent)'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = 'none'
                ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-strong)'
              }}
            >
              {langMeta[lang].label}
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>

            {langOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  boxShadow: '0 12px 32px var(--shadow-color)',
                  minWidth: 160,
                  overflow: 'hidden',
                  zIndex: 100,
                }}
              >
                {(['en', 'fr', 'ar'] as Lang[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => { setLang(l); setLangOpen(false) }}
                    style={{
                      display: 'flex',
                      width: '100%',
                      alignItems: 'center',
                      padding: '0.75rem 1rem',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: l === lang ? 'var(--accent)' : 'var(--text-primary)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'background 0.15s',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-sunken)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
                  >
                    {l === 'en' ? 'English' : l === 'fr' ? 'Français' : 'العربية'}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            style={{
              width: 42, height: 42,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--border-strong)',
              background: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              transition: 'border-color 0.2s var(--ease), background 0.2s var(--ease), transform 0.3s var(--ease)',
            }}
            onMouseEnter={(e) => {
              const b = e.currentTarget
              b.style.borderColor = 'var(--accent)'
              b.style.transform = 'rotate(15deg)'
            }}
            onMouseLeave={(e) => {
              const b = e.currentTarget
              b.style.borderColor = 'var(--border-strong)'
              b.style.transform = 'rotate(0)'
            }}
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="show-mobile"
            style={{
              width: 42, height: 42,
              display: 'none',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
            aria-label="Toggle menu"
          >
            <span
              style={{
                width: 22, height: 1.5,
                background: 'var(--text-primary)',
                display: 'block',
                transition: 'transform 0.3s var(--ease), opacity 0.3s var(--ease)',
                transform: mobileOpen ? 'translateY(6.5px) rotate(45deg)' : 'none',
              }}
            />
            <span
              style={{
                width: 22, height: 1.5,
                background: 'var(--text-primary)',
                display: 'block',
                transition: 'opacity 0.3s var(--ease)',
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                width: 22, height: 1.5,
                background: 'var(--text-primary)',
                display: 'block',
                transition: 'transform 0.3s var(--ease), opacity 0.3s var(--ease)',
                transform: mobileOpen ? 'translateY(-6.5px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className="nav-links-mobile"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          padding: '1.5rem',
          fontSize: '1.1rem',
        }}
        data-open={mobileOpen}
      >
        {navLinks.map((link) => (
          <a
            key={link.key}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            style={{ color: 'var(--text-primary)', fontWeight: 500 }}
          >
            {t(link.key)}
          </a>
        ))}
      </div>

      <style jsx>{`
        @media (min-width: 861px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
          .nav-links-mobile { display: none !important; }
        }
        @media (max-width: 860px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
          .nav-links-mobile {
            position: fixed;
            top: 76px; left: 0; right: 0;
            background: var(--bg);
            border-bottom: 1px solid var(--border);
            transform: ${mobileOpen ? 'translateY(0)' : 'translateY(-110%)'};
            opacity: ${mobileOpen ? 1 : 0};
            transition: transform 0.35s var(--ease), opacity 0.3s var(--ease);
          }
        }
      `}</style>
    </nav>
  )
}
