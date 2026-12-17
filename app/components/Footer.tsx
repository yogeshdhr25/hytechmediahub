export default function Footer() {
  return (
    <footer className="bg-black/50 py-12 border-t border-cyan/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-gradient mb-4">HY TECH MEDIA HUB</h3>
            <p className="text-gray-400">Your Digital Growth Partner</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <div className="text-gray-400 space-y-2">
              <p>Social Media Marketing</p>
              <p>Video Production</p>
              <p>Web Development</p>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-gray-400">📧 info@hytechmediahub.com</p>
            <p className="text-gray-400">📱 +91 9607080897</p>
          </div>
        </div>
        <div className="border-t border-cyan/20 pt-8 text-center text-gray-500">
          <p>&copy; 2024 HY Tech Media Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
