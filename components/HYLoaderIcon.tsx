export default function HYLoaderIcon() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 rounded-full border-4 border-cyan/30 animate-spin"></div>
        <div className="absolute inset-2 rounded-full border-2 border-green/30 animate-spin" style={{ animationDirection: 'reverse' }}></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-2xl font-bold text-gradient">HY</div>
        </div>
      </div>
    </div>
  )
}
