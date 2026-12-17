'use client'
import HYLoaderIcon from './HYLoaderIcon'

export default function Preloader() {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <HYLoaderIcon />
    </div>
  )
}
