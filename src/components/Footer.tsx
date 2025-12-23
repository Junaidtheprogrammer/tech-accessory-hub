import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white mb-4">TechAccessory</h3>
            <p className="text-gray-400">
              Your one-stop shop for premium mobile and computer accessories.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-blue-400 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-400 transition">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Contact</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Blog</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Careers</a></li>
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white mb-4">Shop</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-400 transition">Mobile Accessories</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Computer Peripherals</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Audio Devices</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Special Offers</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-400 transition">FAQs</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Shipping Info</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Returns</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Track Order</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 TechAccessory. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
