import ServiceCard from './ServiceCard'

export default function Services() {
  const services = [
    { title: 'Social Media Marketing', description: 'Strategic content and engagement for growth' },
    { title: 'Video Production', description: 'Professional reels, shorts, and content creation' },
    { title: 'Graphic Design', description: 'Creative visuals for your brand' },
    { title: 'Web Development', description: 'Modern websites and digital solutions' },
    { title: 'Branding', description: 'Build your unique brand identity' },
    { title: 'Digital Marketing', description: 'Data-driven marketing strategies' },
  ]

  return (
    <section id="services" className="py-20">
      <h2 className="text-4xl font-bold text-center mb-12 text-gradient">Our Services</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <ServiceCard key={i} title={service.title} description={service.description} />
        ))}
      </div>
    </section>
  )
}
