import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Portfolio from './components/Portfolio'
import Achievements from './components/Achievements'
import EditingStyle from './components/EditingStyle'
import About from './components/About'
import Services from './components/Services'
import Footer from './components/Footer'
import EmailGate from './components/EmailGate'
import ContactModal from './components/ContactModal'
import LegalModal from './components/LegalModal'
import CookieBanner from './components/CookieBanner'

export default function App() {
  const [contactOpen,      setContactOpen]      = useState(false)
  const [contactPreselect, setContactPreselect] = useState(null)
  const [legalPage,        setLegalPage]        = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    window.__openLegal = setLegalPage
    return () => { delete window.__openLegal }
  }, [])

  const openContact = (preselect = null) => {
    setContactPreselect(preselect)
    setContactOpen(true)
  }

  return (
    <>
      <EmailGate />
      <Navbar onContact={() => openContact()} />
      <main>
        <Hero />
        <Portfolio />
        <Achievements />
        <EditingStyle />
        <About onContact={() => openContact()} />
        <Services onContact={openContact} />
      </main>
      <Footer
        onContact={() => openContact()}
        onLegal={setLegalPage}
      />
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        preselect={contactPreselect}
      />
      <LegalModal
        page={legalPage}
        onClose={() => setLegalPage(null)}
        onCookieSettings={() => localStorage.removeItem('brad_cookie_consent')}
      />
      <CookieBanner onOpenCookiePolicy={() => setLegalPage('cookies')} />
    </>
  )
}
