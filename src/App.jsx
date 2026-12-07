import HeroSection from './sections/HeroSection.jsx'
import SignatureCollection from './sections/SignatureCollection.jsx'
import CraftsmanshipSection from './sections/CraftsmanshipSection.jsx'
import InteractiveMenu from './sections/InteractiveMenu.jsx'
import TestimonialsSection from './sections/TestimonialsSection.jsx'
import LocationContact from './sections/LocationContact.jsx'
import Footer from './sections/Footer.jsx'
import InitialLoader from './components/InitialLoader.jsx'

export default function App() {
  return (
    <>
      <InitialLoader />
      <main>
        <HeroSection />
        <SignatureCollection />
        <CraftsmanshipSection />
        <InteractiveMenu />
        <TestimonialsSection />
        <LocationContact />
      </main>
      <Footer />
    </>
  )
}
