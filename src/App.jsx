import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Highlights from './components/Highlights.jsx'
import VegMenu from './components/VegMenu.jsx'
import Experience from './components/Experience.jsx'
import Reviews from './components/Reviews.jsx'
import Reservation from './components/Reservation.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="relative min-h-screen bg-obsidian text-cream">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Highlights />
        <VegMenu />
        <Experience />
        <Reviews />
        <Reservation />
        <Visit />
      </main>
      <Footer />
    </div>
  )
}
