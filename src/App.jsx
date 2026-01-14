import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import PosterSection from './components/PosterSection'
import InfoSection from './components/InfoSection'
import AboutSection from './components/AboutSection'
import PartnersSection from './components/PartnersSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <PosterSection />
      <InfoSection />
      <AboutSection />
      <PartnersSection />
      <Footer />
    </div>
  )
}

export default App
