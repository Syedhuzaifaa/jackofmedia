"use client"

export default function WhyChooseSection() {
  return (
    <section className="bg-gradient-to-b from-cyan-50 to-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-white px-4 py-2 rounded-full mb-4 shadow-sm">
            <span className="text-teal-600 font-semibold text-sm">Why Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose
            <br />
            <span className="text-teal-600">Jack Of Media?</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              number: "01",
              title: "Expert Team",
              desc: "Seasoned designers and strategists with 10+ years of experience",
            },
            {
              number: "02",
              title: "Custom Solutions",
              desc: "Tailored approach for every project and client need",
            },
            {
              number: "03",
              title: "On-time Delivery",
              desc: "We respect deadlines and deliver quality consistently",
            },
            {
              number: "04",
              title: "Transparent Process",
              desc: "Clear communication and regular updates throughout",
            },
            {
              number: "05",
              title: "Competitive Pricing",
              desc: "Best value for money with flexible payment options",
            },
            {
              number: "06",
              title: "Post-Support",
              desc: "Ongoing support after project completion",
            },
          ].map((feature, idx) => (
            <div key={idx} className="group">
              <div className="mb-4">
                <span className="text-4xl font-bold text-teal-600">{feature.number}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
