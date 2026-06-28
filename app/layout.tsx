import type { Metadata } from 'next'
import '@fontsource/fraunces/300.css'
import '@fontsource/fraunces/400.css'
import '@fontsource/fraunces/500.css'
import '@fontsource/fraunces/600.css'
import '@fontsource/fraunces/700.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/noto-naskh-arabic/400.css'
import '@fontsource/noto-naskh-arabic/500.css'
import '@fontsource/noto-naskh-arabic/600.css'
import '@fontsource/noto-naskh-arabic/700.css'
import '@fontsource/noto-sans-arabic/400.css'
import '@fontsource/noto-sans-arabic/500.css'
import '@fontsource/noto-sans-arabic/600.css'
import '@fontsource/noto-sans-arabic/700.css'
import './globals.css'
import { I18nProvider } from '@/lib/i18nContext'
import { ThemeProvider } from '@/lib/themeContext'

export const metadata: Metadata = {
  title: 'Linguarum — Premium Language Certification',
  description:
    'Premium language instruction blending European excellence with cutting-edge digital learning. Certified programs for professionals, students, and teams worldwide.',
  keywords: [
    'language certification',
    'DELF DALF preparation',
    'Goethe-Zertifikat',
    'IELTS Cambridge',
    'CEFR language courses',
    'corporate language training',
    'French German Arabic English courses',
  ],
  openGraph: {
    title: 'Linguarum — Premium Language Certification',
    description:
      'Expert tutors, certified programs, and personalized pathways for professionals, students, and teams worldwide.',
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['fr_FR', 'ar_SA'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Linguarum — Premium Language Certification',
    description: 'Master global languages. Unlock boundless opportunity.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr" data-theme="dark" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <I18nProvider>
            {children}
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
