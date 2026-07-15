import { AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { CustomCursor } from './components/layout/CustomCursor'
import { FloatingNav } from './components/layout/FloatingNav'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { PageLoader } from './components/layout/PageLoader'
import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { HeroSection } from './components/sections/HeroSection'
import { PartnersSection } from './components/sections/PartnersSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { ServicesSection } from './components/sections/ServicesSection'

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <a href="#ana-sayfa" className="skip-link">
        İçeriğe atla
      </a>

      <AnimatePresence>
        {loading && <PageLoader onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <CustomCursor />
      <Header />

      <main>
        <HeroSection ready={!loading} />
        <PartnersSection />
        <ServicesSection />
        <ProjectsSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingNav />
    </>
  )
}
