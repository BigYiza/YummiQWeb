import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-orange-400 mb-4">YummiQ</h3>
            <p className="text-gray-300 mb-4 max-w-md">
              Transform your existing ingredients into an exotic cooking adventure! Turn ordinary ingredients into exotic dishes.
            </p>
            <div className="flex space-x-4">
              <div className="text-gray-400">
                <span className="text-sm">© 2024 YummiQ. All rights reserved.</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-orange-400 transition-colors">
                  Product
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-orange-400 transition-colors">
                  Privacy
                </Link>
              </li>
                              <li>
                  <Link href="/terms" className="text-gray-300 hover:text-orange-400 transition-colors">
                    Terms
                  </Link>
                </li>
                <li>
                  <a 
                    href="https://apps.apple.com/us/app/scanmycoin-identify-value/id6748712298" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-orange-400 transition-colors"
                  >
                    Download App
                  </a>
                </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Email: contact@yummiq.com</li>
              <li>Phone: +86 400-123-4567</li>
              <li>Address: Shanghai, China</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            This website is protected by the laws of the People's Republic of China, and all content is protected by copyright law.
          </p>
        </div>
      </div>
    </footer>
  )
} 