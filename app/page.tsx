'use client'

import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Team from './components/Team'
import WhyHyTech from './components/WhyHyTech'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Portfolio from './components/Portfolio'
import Preloader from './components/Preloader'

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(false)
  }, [])

  if (loading) {
    return <Preloader />
  }

  return (
    <main className="bg-black">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Portfolio />
      <Team />
      <WhyHyTech />
      <CTA />
      <Footer />
    </main>
  )
}
