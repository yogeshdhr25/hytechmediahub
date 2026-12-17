export default function ServiceCard({ title, description }: any) {
  return (
    <div className="glass-morphism p-6 rounded-lg hover:scale-105 transition-transform cursor-pointer group">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan to-green opacity-0 group-hover:opacity-10 rounded-lg transition"></div>
      <h3 className="text-xl font-bold mb-3 text-cyan">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  )
}
