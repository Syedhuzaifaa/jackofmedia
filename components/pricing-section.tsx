"use client"

export default function PricingSection() {
  return (
    <section className="  priceingsection">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Circular Pricing Card */}
          <div className="">
             <img src="/Group1.png" alt="" className="priceimg" />
          </div>

          {/* Right - Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-teal-600 mb-6 leading-tight pricetext">
              Kickstart Your
              <br />
              <span className="text-blue-900">BRAND,</span>
              <span className="text-teal-600">The Smart way.</span>
            </h2>
            <p className=" text-lg mb-8 leading-relaxed pricedesc">
             A Complete Branding And Digital Identity Package for New Startups
            </p>
            <button className="px-8 py-3  text-white slotbtn transition font-semibold">
              Only 3 Slots Left For This Month 
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
