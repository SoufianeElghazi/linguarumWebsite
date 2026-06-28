'use client'

import { useI18n } from '@/lib/i18nContext'

const instructors = [
  {
    langKey: 'instr.c1.lang',
    nameKey: 'instr.c1.name',
    roleKey: 'instr.c1.role',
    initials: 'CR',
    alt: 'French language instructor',
  },
  {
    langKey: 'instr.c2.lang',
    nameKey: 'instr.c2.name',
    roleKey: 'instr.c2.role',
    initials: 'LB',
    alt: 'German language instructor',
  },
  {
    langKey: 'instr.c3.lang',
    nameKey: 'instr.c3.name',
    roleKey: 'instr.c3.role',
    initials: 'LH',
    alt: 'Arabic language instructor',
  },
  {
    langKey: 'instr.c4.lang',
    nameKey: 'instr.c4.name',
    roleKey: 'instr.c4.role',
    initials: 'JW',
    alt: 'English language instructor',
  },
]

export default function Instructors() {
  const { t } = useI18n()

  return (
    <section id="instructors" style={{ padding: '6rem 0' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 1.5rem' }}>
        <div className="reveal" style={{ maxWidth: 640, marginBottom: '4rem' }}>
          <span className="eyebrow">{t('instr.eyebrow')}</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', marginTop: '1rem' }}>
            {t('instr.title')}
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontSize: '1.05rem' }}>
            {t('instr.sub')}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {instructors.map((instr, i) => (
            <div
              key={i}
              className="instructor-card reveal"
              style={{
                position: 'relative',
                borderRadius: 16,
                overflow: 'hidden',
                aspectRatio: '3/4',
                perspective: '800px',
                cursor: 'pointer',
              }}
            >
              <div className="instructor-img-wrap">
                <div
                  aria-hidden="true"
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background:
                      'radial-gradient(circle at 50% 38%, var(--cobalt-light) 0%, var(--cobalt) 55%, var(--ink) 100%)',
                  }}
                >
                  <div
                    style={{
                      width: '58%',
                      aspectRatio: '1/1',
                      borderRadius: '50%',
                      border: '1.5px solid rgba(212, 175, 55, 0.55)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        inset: 6,
                        borderRadius: '50%',
                        border: '1px solid rgba(212, 175, 55, 0.35)',
                      }}
                    />
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.9rem',
                        fontWeight: 500,
                        letterSpacing: '0.04em',
                        background: 'linear-gradient(180deg, #fff4c4 0%, #d4af37 55%, #a6751e 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {instr.initials}
                    </span>
                  </div>
                </div>
              </div>

              {/* Overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(11,18,32,0.92) 0%, rgba(11,18,32,0.1) 55%, transparent 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '1.25rem',
                  color: '#fff',
                  transition: 'background 0.4s var(--ease)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background =
                    'linear-gradient(to top, rgba(11,18,32,0.97) 0%, rgba(11,18,32,0.3) 55%, rgba(11,18,32,0.05) 100%)'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background =
                    'linear-gradient(to top, rgba(11,18,32,0.92) 0%, rgba(11,18,32,0.1) 55%, transparent 100%)'
                }}
              >
                <span
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                    marginBottom: '0.5rem',
                    fontWeight: 600,
                  }}
                >
                  {t(instr.langKey)}
                </span>
                <h4 style={{ fontSize: '1.1rem', marginBottom: 2 }}>{t(instr.nameKey)}</h4>
                <span style={{ fontSize: '0.8rem', opacity: 0.75 }}>{t(instr.roleKey)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
