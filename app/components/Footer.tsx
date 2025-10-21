import Link from 'next/link';
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-display font-bold text-white mb-4 bg-gradient-to-r from-primary-400 to-gold-400 bg-clip-text text-transparent">
              ✨ Maharaja Collection
            </h3>
            <p className="mb-4 text-sm">
              Your premium destination for authentic Indian ethnic wear and accessories. 
              Bringing traditional elegance to modern India.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-400 transition">
                <FiFacebook className="text-xl" />
              </a>
              <a href="#" className="hover:text-primary-400 transition">
                <FiInstagram className="text-xl" />
              </a>
              <a href="#" className="hover:text-primary-400 transition">
                <FiTwitter className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-primary-400 transition">About Us</Link></li>
              <li><Link href="/products" className="hover:text-primary-400 transition">Shop</Link></li>
              <li><Link href="/track-order" className="hover:text-primary-400 transition">Track Order</Link></li>
              <li><Link href="/size-guide" className="hover:text-primary-400 transition">Size Guide</Link></li>
              <li><Link href="/faq" className="hover:text-primary-400 transition">FAQs</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/contact" className="hover:text-primary-400 transition">Contact Us</Link></li>
              <li><Link href="/shipping" className="hover:text-primary-400 transition">Shipping & Delivery</Link></li>
              <li><Link href="/returns" className="hover:text-primary-400 transition">Returns & Exchanges</Link></li>
              <li><Link href="/privacy" className="hover:text-primary-400 transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary-400 transition">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Get In Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FiMapPin className="mt-1 flex-shrink-0" />
                <span>123 Fashion Street, Mumbai, Maharashtra 400001, India</span>
              </li>
              <li className="flex items-center gap-2">
                <FiPhone />
                <a href="tel:+911234567890" className="hover:text-primary-400 transition">+91 123 456 7890</a>
              </li>
              <li className="flex items-center gap-2">
                <FiMail />
                <a href="mailto:support@maharajacollection.in" className="hover:text-primary-400 transition">
                  support@maharajacollection.in
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-sm mb-2">Subscribe to our newsletter</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-3 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none flex-1"
                />
                <button className="bg-gradient-to-r from-primary-600 to-primary-700 px-4 py-2 rounded-r-lg hover:from-primary-700 hover:to-primary-800 transition">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods & Copyright */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-center md:text-left">
              © 2024 Maharaja Collection. All rights reserved.
            </p>
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <p className="text-sm">We Accept:</p>
              <div className="flex gap-3 items-center">
                <span className="bg-white px-3 py-1 rounded text-gray-900 font-semibold text-xs">UPI</span>
                <span className="bg-white px-3 py-1 rounded text-gray-900 font-semibold text-xs">Paytm</span>
                <span className="bg-white px-3 py-1 rounded text-gray-900 font-semibold text-xs">Razorpay</span>
                <span className="bg-white px-3 py-1 rounded text-gray-900 font-semibold text-xs">COD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
