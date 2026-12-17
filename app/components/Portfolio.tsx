export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20">
      <h2 className="text-4xl font-bold text-center mb-12 text-gradient">Our Work</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass-morphism p-8 rounded-lg text-center">
          <div className="text-5xl mb-4">🎥</div>
          <h3 className="text-2xl font-bold mb-2">100+ Clients</h3>
          <p className="text-gray-400">Serving businesses across Maharashtra</p>
        </div>
        <div className="glass-morphism p-8 rounded-lg text-center">
          <div className="text-5xl mb-4">📱</div>
          <h3 className="text-2xl font-bold mb-2">500+ Content Pieces</h3>
          <p className="text-gray-400">Professional reels and social content</p>
        </div>
      </div>
    </section>
  )
}
