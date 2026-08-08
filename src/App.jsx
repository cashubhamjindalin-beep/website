import Header from './components/Header'
import HeroSection from './components/HeroSection'
import AuthorityAuditSection from './components/AuthorityAuditSection'
import AuthorityTruthsSection from './components/AuthorityTruthsSection'
import ServicesSection from './components/ServicesSection'
import PerspectiveSection from './components/PerspectiveSection'
import FinalCTASection from './components/FinalCTASection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import SeoHead from './components/SeoHead'

function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#171717]">
      <SeoHead />
      <Header />
      <main>
        <HeroSection />
        <AuthorityAuditSection />
        <AuthorityTruthsSection />
        <ServicesSection />
        <PerspectiveSection />
        <FinalCTASection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
