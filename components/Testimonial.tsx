'use client'

import { useI18n } from '@/lib/i18nContext'

export default function Testimonial() {
  const { t } = useI18n()

  return (
    <section
      id="corporate"
      style={{
        background: 'var(--cobalt)',
        color: '#F4F1E8',
        position: 'relative',
        overflow: 'hidden',
        padding: '6rem 0',
      }}
    >
      {/* Background pattern */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(212,175,55,0.06) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(200,16,46,0.06) 0%, transparent 50%)`,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{ maxWidth: 1240, margin: '0 auto', padding: '0 1.5rem' }}
      >
        <div
          className="reveal"
          style={{
            maxWidth: 760,
            margin: '0 auto',
            textAlign: 'center',
            position: 'relative',
          }}
        >
          {/* Quote mark */}
          <svg
            style={{ width: 40, height: 40, color: 'var(--gold)', margin: '0 auto 1.5rem', opacity: 0.8 }}
            viewBox="0 0 40 40"
            fill="none"
          >
            <path
              d="M10 24c0-6 4-10 9-11v4c-3 1-5 3.5-5 7h5v9H10v-9zM23 24c0-6 4-10 9-11v4c-3 1-5 3.5-5 7h5v9H23v-9z"
              fill="currentColor"
            />
          </svg>

          <blockquote
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.4rem, 2.4vw, 1.9rem)',
              fontWeight: 400,
              lineHeight: 1.4,
              marginBottom: '2rem',
              fontStyle: 'italic',
            }}
          >
            "{t('testimonial.quote')}"
          </blockquote>

          <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
            <strong style={{ display: 'block', fontWeight: 600, opacity: 1, marginBottom: 2 }}>
              {t('testimonial.name')}
            </strong>
            <span>{t('testimonial.role')}</span>
          </div>

          {/* Logo row */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '2.5rem',
              marginTop: '3rem',
              opacity: 0.4,
              flexWrap: 'wrap',
            }}
          >
            {['Veltrix', 'Meridian', 'Solara', 'Praxis', 'Novaq'].map((name) => (
              <span
                key={name}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.1rem',
                  letterSpacing: '0.06em',
                  transition: 'opacity 0.2s',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.4')}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
