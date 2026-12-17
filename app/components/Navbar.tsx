'use client'
import { useState } from 'react'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-cyan/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-gradient">HY TECH</div>
        <div className="hidden md:flex gap-8">
          <a href="#services" className="hover:text-cyan transition">Services</a>
          <a href="#team" className="hover:text-cyan transition">Team</a>
          <a href="#portfolio" className="hover:text-cyan transition">Portfolio</a>
          <a href="#contact" className="hover:text-cyan transition">Contact</a>
        </div>
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <span className="text-2xl">☰</span>
        </button>
      </div>
      {isOpen && <MobileMenu isOpen={isOpen} setIsOpen={setIsOpen} />}
    </nav>
  )
}
