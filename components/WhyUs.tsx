'use client'

import { useEffect, useRef } from 'react'
import { useI18n } from '@/lib/i18nContext'
import { useTheme } from '@/lib/themeContext'

export default function WhyUs() {
  const { t } = useI18n()
  const { theme } = useTheme()
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (imgRef.current) {
            const rect = imgRef.current.parentElement!.getBoundingClientRect()
            const vh = window.innerHeight
            if (rect.top < vh && rect.bottom > 0) {
              const progress = (vh - rect.top) / (vh + rect.height)
              const offset = (progress - 0.5) * 40
              imgRef.current.style.transform = `translateY(${offset}px) scale(1.08)`
            }
          }
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const features = [
    { titleKey: 'why.f1.title', descKey: 'why.f1.desc' },
    { titleKey: 'why.f2.title', descKey: 'why.f2.desc' },
    { titleKey: 'why.f3.title', descKey: 'why.f3.desc' },
  ]

  const stats = [
    { num: '98%', key: 'why.s1' },
    { num: '40+', key: 'why.s2' },
    { num: '15 yrs', key: 'why.s3' },
  ]

  return (
    <section id="why-us" style={{ padding: '6rem 0' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 1.5rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
          }}
        >
          {/* Image */}
          <div
            className="reveal"
            style={{
              position: 'relative',
              borderRadius: 16,
              overflow: 'hidden',
              aspectRatio: '4/5',
            }}
          >
            <img
              ref={imgRef}
              src={theme === 'dark' ? '/images/why-us.svg' : '/images/why-us-light.svg'}
              alt="An open book with language glyphs rising from its pages, representing certified instruction"
              style={{
                width: '100%',
                height: '108%',
                objectFit: 'cover',
                willChange: 'transform',
                transform: 'scale(1.08)',
              }}
            />
            {/* Seal badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '1.5rem',
                left: '1.5rem',
                width: 84,
                height: 84,
                background: 'var(--bg-elevated)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent)',
                boxShadow: '0 12px 32px var(--shadow-color)',
                transition: 'transform 0.3s var(--ease)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1) rotate(10deg)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1) rotate(0)')}
            >
              <svg viewBox="0 0 48 48" fill="none" width="48" height="48">
                <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.4" />
                <path d="M16 24l5 5 11-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          {/* Text */}
          <div className="reveal">
            <span className="eyebrow">{t('why.eyebrow')}</span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', marginTop: '1rem' }}>
              {t('why.title')}
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontSize: '1.05rem' }}>
              {t('why.sub')}
            </p>

            {/* Features */}
            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {features.map((f) => (
                <div
                  key={f.titleKey}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'flex-start',
                    padding: '1rem',
                    borderRadius: 8,
                    transition: 'background 0.2s var(--ease)',
                    cursor: 'default',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-elevated)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <svg
                    style={{ width: 20, height: 20, flexShrink: 0, color: 'var(--accent)', marginTop: 3 }}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                  <p>
                    <strong
                      style={{
                        color: 'var(--text-primary)',
                        display: 'block',
                        marginBottom: 2,
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      {t(f.titleKey)}
                    </strong>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                      {t(f.descKey)}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1.5rem',
                marginTop: '2rem',
              }}
            >
              {stats.map((s) => (
                <div
                  key={s.key}
                  style={{
                    borderTop: '2px solid var(--accent)',
                    paddingTop: '0.75rem',
                    transition: 'border-color 0.2s var(--ease)',
                    cursor: 'default',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.borderColor = 'var(--gold)')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.borderColor = 'var(--accent)')}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2rem',
                      display: 'block',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {s.num}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem', display: 'block' }}>
                    {t(s.key)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
