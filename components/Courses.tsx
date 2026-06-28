'use client'

import { useI18n } from '@/lib/i18nContext'

const StampSVG = () => (
  <svg viewBox="0 0 56 56" fill="none">
    <circle cx="28" cy="28" r="25" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="28" cy="28" r="19" stroke="currentColor" strokeWidth="1.4" />
    <path d="M19 28L25 34L37 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const cards = [
  {
    titleKey: 'courses.card1.title',
    descKey: 'courses.card1.desc',
    meta1Key: 'courses.card1.meta1',
    meta2Key: 'courses.card1.meta2',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="6" y="10" width="36" height="28" rx="2" />
        <path d="M6 18h36M16 10v8M32 10v8" />
        <path d="M14 26l4 4-4 4M24 30h10" />
      </svg>
    ),
    bannerFrom: 'var(--signal-red-deep)',
    bannerTo: 'var(--ink)',
  },
  {
    titleKey: 'courses.card2.title',
    descKey: 'courses.card2.desc',
    meta1Key: 'courses.card2.meta1',
    meta2Key: 'courses.card2.meta2',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="24" cy="24" r="18" />
        <path d="M6 24h36M24 6c4.5 5 7 11.5 7 18s-2.5 13-7 18c-4.5-5-7-11.5-7-18s2.5-13 7-18z" />
      </svg>
    ),
    bannerFrom: 'var(--cobalt-light)',
    bannerTo: 'var(--ink)',
  },
  {
    titleKey: 'courses.card3.title',
    descKey: 'courses.card3.desc',
    meta1Key: 'courses.card3.meta1',
    meta2Key: 'courses.card3.meta2',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M24 6l16 8-16 8-16-8 16-8z" />
        <path d="M14 22v10c0 2 4.5 4 10 4s10-2 10-4V22" />
      </svg>
    ),
    bannerFrom: 'var(--gold)',
    bannerTo: 'var(--ink)',
  },
]

export default function Courses() {
  const { t } = useI18n()

  return (
    <section id="courses" style={{ padding: '6rem 0' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Section header */}
        <div className="reveal" style={{ maxWidth: 640, marginBottom: '4rem' }}>
          <span className="eyebrow">{t('courses.eyebrow')}</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', marginTop: '1rem' }}>
            {t('courses.title')}
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontSize: '1.05rem' }}>
            {t('courses.sub')}
          </p>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {cards.map((card, i) => (
            <div
              key={i}
              className="course-card reveal"
              style={{
                position: 'relative',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.4s var(--ease), box-shadow 0.4s var(--ease), border-color 0.4s var(--ease)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.transform = 'translateY(-6px)'
                el.style.boxShadow = '0 24px 48px -16px var(--shadow-color)'
                el.style.borderColor = 'var(--border-strong)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = 'none'
                el.style.borderColor = 'var(--border)'
              }}
            >
              {/* Card banner — gradient field with oversized icon watermark */}
              <div
                style={{
                  position: 'relative',
                  height: 180,
                  overflow: 'hidden',
                  background: `linear-gradient(150deg, ${card.bannerFrom} 0%, ${card.bannerTo} 100%)`,
                }}
              >
                <div
                  className="course-card-watermark"
                  style={{
                    position: 'absolute',
                    right: -18,
                    bottom: -22,
                    width: 168,
                    height: 168,
                    color: 'rgba(255,255,255,0.16)',
                    transition: 'transform 0.6s var(--ease)',
                  }}
                >
                  {card.icon}
                </div>
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to bottom, transparent 50%, var(--bg-elevated) 100%)',
                  }}
                />
              </div>

              {/* Stamp badge */}
              <span
                className="course-card-stamp"
                style={{ color: 'var(--seal)', width: 56, height: 56 }}
              >
                <StampSVG />
              </span>

              {/* Card body */}
              <div style={{ padding: '1.5rem 2rem 2rem' }}>
                <span
                  style={{
                    color: 'var(--cobalt)',
                    width: 44,
                    height: 44,
                    display: 'block',
                    marginBottom: '1rem',
                  }}
                >
                  {card.icon}
                </span>

                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>
                  {t(card.titleKey)}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                  {t(card.descKey)}
                </p>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border)',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span>{t(card.meta1Key)}</span>
                  <span>{t(card.meta2Key)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
