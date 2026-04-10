import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png';
import Hero from './components/Hero';
import './App.css'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Offers from './components/Offers';
import OfferCard from './components/OfferCard';
import About from './components/About';
import Testimonials from './components/Testimonials';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Offers />
      <Testimonials />
      <OfferCard />
      <Footer />
    </>
  )
}

export default App
