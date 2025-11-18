"use client"

import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#E2ECF3] text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-teal-500 rounded-full"></div>
              <span className="text-xl font-bold">Jack of Media</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Transforming ideas into compelling visual experiences. Your creative partner for digital success.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Brand Design
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Social Media
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-bold text-white mb-4">Connect With Us</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Twitter
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  LinkedIn
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-teal-400 transition">
                  Dribbble
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2025 Jack of Media. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <Link href="#" className="text-gray-400 hover:text-teal-400 transition">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-teal-400 transition">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
