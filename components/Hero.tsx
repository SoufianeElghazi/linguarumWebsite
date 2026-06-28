'use client'

import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { useI18n } from '@/lib/i18nContext'
import { useTheme } from '@/lib/themeContext'

const FallingStars = dynamic(() => import('./FallingStars'), { ssr: false })
const ThreeScene = dynamic(() => import('./ThreeScene'), { ssr: false })

export default function Hero() {
  const { t } = useI18n()
  const { theme } = useTheme()
  const bgImgRef = useRef<HTMLImageElement>(null)
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (bgImgRef.current) {
            const offset = Math.min(window.scrollY * 0.25, 120)
            bgImgRef.current.style.transform = `translateY(${offset}px) scale(1.05)`
          }
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const headline = t('hero.headline')
  const em = t('hero.headlineEm')
  const parts = headline.split(em)

  return (
    <header
      ref={heroRef}
      id="top"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 76,
        overflow: 'hidden',
      }}
    >
      {/* Background image — self-hosted, brand-matched abstract lattice */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <img
          ref={bgImgRef}
          src={theme === 'dark' ? '/images/hero-bg.svg' : '/images/hero-bg-light.svg'}
          alt=""
          style={{
            width: '100%',
            height: '115%',
            objectFit: 'cover',
            willChange: 'transform',
            transform: 'scale(1.05)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(120deg,
              color-mix(in srgb, var(--bg) 93%, transparent) 0%,
              color-mix(in srgb, var(--bg) 60%, transparent) 45%,
              color-mix(in srgb, var(--bg) 25%, transparent) 100%)`,
          }}
        />
      </div>

      {/* Three.js floating glyphs */}
      <ThreeScene />

      {/* Falling stars overlay */}
      <FallingStars />

      {/* Content */}
      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          padding: '0 1.5rem',
          position: 'relative',
          zIndex: 3,
          width: '100%',
        }}
      >
        <div
          className="reveal"
          style={{ maxWidth: 680, paddingTop: '3rem', paddingBottom: '3rem' }}
        >
          <span className="eyebrow" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>
            {t('hero.eyebrow')}
          </span>

          <h1
            style={{
              fontSize: 'clamp(2.5rem, 5.2vw, 4.2rem)',
              marginBottom: '1.5rem',
              fontWeight: 500,
              marginTop: '1.5rem',
            }}
          >
            {parts[0]}
            <em style={{ fontStyle: 'italic', color: 'var(--accent)', fontWeight: 500 }}>
              {em}
            </em>
            {parts[1]}
          </h1>

          <p
            style={{
              fontSize: '1.125rem',
              color: 'var(--text-secondary)',
              maxWidth: 540,
              marginBottom: '2rem',
            }}
          >
            {t('hero.sub')}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <a
              href="#courses"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0.95rem 1.75rem',
                borderRadius: 4,
                fontSize: '0.9rem',
                fontWeight: 600,
                background: 'var(--accent)',
                color: '#fff',
                transition: 'transform 0.3s var(--ease), box-shadow 0.3s var(--ease)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 10px 30px -8px var(--accent-deep)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {t('hero.cta')}
            </a>
            <a
              href="#corporate"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0.5rem 0',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                borderBottom: '1px solid var(--border-strong)',
                transition: 'border-color 0.2s var(--ease), color 0.2s var(--ease)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.color = 'var(--accent)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-strong)'
                e.currentTarget.style.color = 'var(--text-primary)'
              }}
            >
              {t('hero.ctaSecondary')}
            </a>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div
        style={{
          position: 'absolute',
          bottom: '4rem',
          right: '1.5rem',
          zIndex: 3,
          display: 'flex',
          gap: '2rem',
        }}
        className="hero-stats-desktop"
      >
        {[
          { num: '12', key: 'hero.stat1' },
          { num: '98%', key: 'hero.stat2' },
          { num: '40+', key: 'hero.stat3' },
        ].map((s) => (
          <div key={s.key} style={{ textAlign: 'center' }}>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontSize: '1.8rem',
                color: 'var(--accent)',
              }}
            >
              {s.num}
            </span>
            <span
              style={{
                fontSize: '0.7rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-secondary)',
              }}
            >
              {t(s.key)}
            </span>
          </div>
        ))}
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .hero-stats-desktop { display: none !important; }
        }
      `}</style>
    </header>
  )
}
