"use client"

export default function ContactSection() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="flex justify-center">
          <div className=" inline-block bg-white px-4 py-3 mb-4 shadow-sm main-btn">
            <div className="flex gap-3">
              <img src="/JM1.png" alt="" width={50} height={27} />
              <span className="text-teal-600 font-semibold text-sm">
                About Us
              </span>
            </div>
          </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <div>
            
            <h2 className="aboutus-text text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Why Choose
              <br />
              <span className="text-teal-600">Jack Of Media?</span>
            </h2>
            <div className="space-y-6">
              {[
                {
                  icon: "⭐",
                  title: "Award-Winning Design",
                  desc: "Recognized for creative excellence and innovation",
                },
                {
                  icon: "🎯",
                  title: "Results-Driven Approach",
                  desc: "Every project aligned with your business goals",
                },
                {
                  icon: "🤝",
                  title: "Dedicated Support",
                  desc: "24/7 support and regular communication",
                },
                {
                  icon: "🚀",
                  title: "Fast Delivery",
                  desc: "Quick turnaround without compromising quality",
                },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="text-3xl flex-shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Mobile Mockup */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-64 md:w-72">
              {/* Phone Frame */}
              <div className="bg-gray-900 rounded-3xl p-3 shadow-2xl" style={{ aspectRatio: "9/19" }}>
                {/* Phone Screen */}
                <div className="bg-gradient-to-b from-teal-50 to-cyan-50 rounded-2xl h-full overflow-hidden flex flex-col">
                  {/* Status Bar */}
                  <div className="bg-gray-900 h-6 rounded-t-2xl"></div>

                  {/* Screen Content */}
                  <div className="flex-1 p-4 overflow-y-auto">
                    <div className="bg-white rounded-lg p-3 mb-3 shadow-sm">
                      <div className="w-full h-3 bg-teal-200 rounded mb-2"></div>
                      <div className="w-3/4 h-2 bg-gray-200 rounded"></div>
                    </div>
                    <div className="bg-white rounded-lg p-3 mb-3 shadow-sm">
                      <div className="w-full h-3 bg-teal-200 rounded mb-2"></div>
                      <div className="w-3/4 h-2 bg-gray-200 rounded"></div>
                    </div>
                    <div className="bg-white rounded-lg p-3 shadow-sm">
                      <div className="w-full h-3 bg-teal-200 rounded mb-2"></div>
                      <div className="w-3/4 h-2 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
