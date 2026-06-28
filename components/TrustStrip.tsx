'use client'

import { useI18n } from '@/lib/i18nContext'

export default function TrustStrip() {
  const { t } = useI18n()

  const items = ['trust.1', 'trust.2', 'trust.3', 'trust.4', 'trust.5']
  const doubled = [...items, ...items] // for seamless scroll

  return (
    <div
      style={{
        padding: '2rem 0',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-sunken)',
        overflow: 'hidden',
      }}
    >
      <div className="trust-track">
        {doubled.map((key, i) => (
          <span
            key={i}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.95rem',
              letterSpacing: '0.02em',
              color: 'var(--text-secondary)',
              opacity: 0.75,
              whiteSpace: 'nowrap',
              padding: '0 3rem',
              transition: 'opacity 0.2s',
              cursor: 'default',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.75')}
          >
            {t(key)}
            <span style={{ marginLeft: '3rem', color: 'var(--border-strong)' }}>·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
