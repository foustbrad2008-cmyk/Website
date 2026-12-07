import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Portfolio from './components/Portfolio'
import Achievements from './components/Achievements'
import EditingStyle from './components/EditingStyle'
import About from './components/About'
import Services from './components/Services'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <Achievements />
        <EditingStyle />
        <About />
        <Services />
      </main>
      <Footer />
    </>
  )
}
