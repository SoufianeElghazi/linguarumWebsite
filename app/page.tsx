import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import TrustStrip from '@/components/TrustStrip'
import Courses from '@/components/Courses'
import WhyUs from '@/components/WhyUs'
import Instructors from '@/components/Instructors'
import Testimonial from '@/components/Testimonial'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'
import ScrollRevealInit from '@/components/ScrollRevealInit'

export default function Home() {
  return (
    <>
      <ScrollRevealInit />
      <Nav />
      <Hero />
      <TrustStrip />

      <Courses />

      {/* Divider */}
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 1.5rem' }}>
        <div className="divider-stamped">
          <span className="stamp-mark stamp">
            <svg viewBox="0 0 28 28" fill="none" width="28" height="28">
              <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="14" cy="14" r="7" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
        </div>
      </div>

      <WhyUs />
      <Instructors />
      <Testimonial />
      <FinalCTA />
      <Footer />
    </>
  )
}
