'use client'

import { useI18n } from '@/lib/i18nContext'

export default function Footer() {
  const { t } = useI18n()

  return (
    <footer
      style={{
        background: 'var(--bg-sunken)',
        borderTop: '1px solid var(--border)',
        padding: '4rem 0 2rem',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 1.5rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '2rem',
            paddingBottom: '3rem',
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: 'span 2' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                fontWeight: 600,
                marginBottom: '1rem',
              }}
            >
              <span style={{ color: 'var(--accent)', display: 'inline-flex' }}>
                <svg viewBox="0 0 40 40" width="28" height="28" fill="none">
                  <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="20" cy="20" r="13" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </span>
              {t('brand')}
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: 280 }}>
              {t('footer.tagline')}
            </p>
          </div>

          {/* Programs */}
          <div>
            <h5
              style={{
                fontSize: '0.78rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-secondary)',
                marginBottom: '1rem',
                fontWeight: 600,
              }}
            >
              {t('footer.programs')}
            </h5>
            {['footer.l1', 'footer.l2', 'footer.l3'].map((k) => (
              <a
                key={k}
                href="#courses"
                style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  marginBottom: '0.75rem',
                  color: 'var(--text-primary)',
                  opacity: 0.85,
                  transition: 'opacity 0.2s, color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '1'
                  e.currentTarget.style.color = 'var(--accent)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '0.85'
                  e.currentTarget.style.color = 'var(--text-primary)'
                }}
              >
                {t(k)}
              </a>
            ))}
          </div>

          {/* Company */}
          <div>
            <h5
              style={{
                fontSize: '0.78rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-secondary)',
                marginBottom: '1rem',
                fontWeight: 600,
              }}
            >
              {t('footer.company')}
            </h5>
            {[
              { k: 'footer.l4', href: '#why-us' },
              { k: 'footer.l5', href: '#instructors' },
              { k: 'footer.l6', href: '#corporate' },
            ].map(({ k, href }) => (
              <a
                key={k}
                href={href}
                style={{
                  display: 'block',
                  fontSize: '0.9rem',
                  marginBottom: '0.75rem',
                  color: 'var(--text-primary)',
                  opacity: 0.85,
                  transition: 'opacity 0.2s, color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '1'
                  e.currentTarget.style.color = 'var(--accent)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '0.85'
                  e.currentTarget.style.color = 'var(--text-primary)'
                }}
              >
                {t(k)}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h5
              style={{
                fontSize: '0.78rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-secondary)',
                marginBottom: '1rem',
                fontWeight: 600,
              }}
            >
              {t('footer.contact')}
            </h5>
            <a
              href="mailto:hello@linguarum.example"
              style={{
                display: 'block',
                fontSize: '0.9rem',
                marginBottom: '0.75rem',
                color: 'var(--text-primary)',
                opacity: 0.85,
                transition: 'opacity 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '1'
                e.currentTarget.style.color = 'var(--accent)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '0.85'
                e.currentTarget.style.color = 'var(--text-primary)'
              }}
            >
              hello@linguarum.example
            </a>
            <a
              href="tel:+33100000000"
              style={{
                display: 'block',
                fontSize: '0.9rem',
                color: 'var(--text-primary)',
                opacity: 0.85,
                transition: 'opacity 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '1'
                e.currentTarget.style.color = 'var(--accent)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '0.85'
                e.currentTarget.style.color = 'var(--text-primary)'
              }}
            >
              +33 1 00 00 00 00
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '2rem',
            borderTop: '1px solid var(--border)',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <span>{t('footer.copyright')}</span>
          <span>{t('footer.legal')}</span>
        </div>
      </div>
    </footer>
  )
}
