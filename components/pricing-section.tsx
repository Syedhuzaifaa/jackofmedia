"use client"

export default function PricingSection() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Circular Pricing Card */}
          <div className="flex justify-center md:justify-start">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              {/* Outer circle */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-100 to-cyan-100 opacity-50"></div>
              {/* Inner card */}
              <div className="absolute inset-8 rounded-3xl bg-gradient-to-br from-teal-900 to-teal-800 shadow-2xl flex flex-col items-center justify-center p-8 text-white text-center">
                <div className="mb-4">
                  <div className="inline-block bg-white bg-opacity-20 px-4 py-2 rounded-full mb-6">
                    <span className="text-sm font-semibold">Kickstart Package</span>
                  </div>
                </div>
                <div className="mb-6">
                  <span className="text-6xl font-bold">$999</span>
                  <span className="text-teal-200">/project</span>
                </div>
                <ul className="text-sm space-y-2 mb-8 text-left w-full">
                  <li className="flex items-center gap-2">✓ 5 Design Concepts</li>
                  <li className="flex items-center gap-2">✓ 2 Rounds of Revisions</li>
                  <li className="flex items-center gap-2">✓ High-res Files</li>
                  <li className="flex items-center gap-2">✓ Quick Turnaround</li>
                </ul>
                <button className="w-full bg-white text-teal-900 font-bold py-3 rounded-lg hover:bg-teal-50 transition">
                  Get Started
                </button>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Kickstart Your
              <br />
              <span className="text-teal-600">Ideas the</span>
              <br />
              Smart Way.
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Our kickstart package gives you everything you need to launch your creative project with confidence.
              Perfect for startups, small businesses, and bold ideas ready to make an impact.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex gap-4">
                <div className="text-3xl">🚀</div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Fast Execution</h4>
                  <p className="text-gray-600">Get your project completed in 5-7 business days</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-3xl">✨</div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Quality Design</h4>
                  <p className="text-gray-600">Professional-grade designs tailored to your needs</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-3xl">💰</div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Affordable Pricing</h4>
                  <p className="text-gray-600">Transparent pricing with no hidden fees</p>
                </div>
              </div>
            </div>
            <button className="px-8 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition font-semibold">
              View All Packages →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
