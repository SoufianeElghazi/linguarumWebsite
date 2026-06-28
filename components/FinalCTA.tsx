'use client'

import { useI18n } from '@/lib/i18nContext'

export default function FinalCTA() {
  const { t } = useI18n()

  return (
    <section
      id="contact"
      style={{ padding: '6rem 0', textAlign: 'center', position: 'relative' }}
    >
      {/* Decorative rings */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 600,
          height: 600,
          borderRadius: '50%',
          border: '1px solid var(--border)',
          pointerEvents: 'none',
          opacity: 0.4,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 900,
          height: 900,
          borderRadius: '50%',
          border: '1px solid var(--border)',
          pointerEvents: 'none',
          opacity: 0.2,
        }}
      />

      <div
        className="reveal"
        style={{ maxWidth: 1240, margin: '0 auto', padding: '0 1.5rem', position: 'relative' }}
      >
        <span className="eyebrow" style={{ display: 'inline-flex' }}>
          {t('cta.eyebrow')}
        </span>
        <h2
          style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            maxWidth: 720,
            margin: '1rem auto 2rem',
          }}
        >
          {t('cta.title')}
        </h2>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <a
            href="#"
            className="pulse"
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
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'
              e.currentTarget.style.boxShadow = '0 12px 32px -8px var(--accent-deep)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            {t('cta.primary')}
          </a>
          <a
            href="#"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '0.5rem 0',
              fontSize: '0.9rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              borderBottom: '1px solid var(--border-strong)',
              transition: 'border-color 0.2s, color 0.2s',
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
            {t('cta.secondary')}
          </a>
        </div>
      </div>
    </section>
  )
}
