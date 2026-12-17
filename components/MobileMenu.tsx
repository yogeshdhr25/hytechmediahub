'use client'
export default function MobileMenu({ isOpen, setIsOpen }: any) {
  if (!isOpen) return null
  return (
    <div className="glass-morphism md:hidden border-t border-cyan/20 p-4">
      <div className="flex flex-col gap-4">
        <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
        <a href="#team" onClick={() => setIsOpen(false)}>Team</a>
        <a href="#portfolio" onClick={() => setIsOpen(false)}>Portfolio</a>
        <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
      </div>
    </div>
  )
}
