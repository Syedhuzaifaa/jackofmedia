"use client"

import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="fixed top-9 left-0 right-0 z-55 bg-opacity-95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-3  bg-white rounded-2xl cus-navbar">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className=" ">
              <img src="/JM1.png" alt="" width={100} height={90}/>
            </div>
            <span className="jack-logo-text">JACK OF MEDIA</span>
          </div>

          {/* Center Navigation */}
          <div className="hidden md:flex items-center gap-8 nav-item">
            <Link href="#" className="text-gray-700 hover:text-blue-900 font-medium transition">
              Home
            </Link>
            <Link href="#" className="text-gray-700 hover:text-blue-900 font-medium transition">
              Services
            </Link>
            <Link href="#" className="text-gray-700 hover:text-blue-900 font-medium transition">
              Portfolio
            </Link>
            <Link href="#" className="text-gray-700 hover:text-blue-900 font-medium transition">
              Packages
            </Link>
            <Link href="#" className="text-gray-700 hover:text-blue-900 font-medium transition">
              Process
            </Link>
          </div>

          {/* Contact Button */}
          <button className="px-6 py-2 bg-blue-900 text-white rounded-full font-bold hover:bg-blue-950 transition contact-btn">
            CONTACT US
          </button>
        </div>
      </div>
    </nav>
  )
}
