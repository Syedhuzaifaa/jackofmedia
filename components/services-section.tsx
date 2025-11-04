"use client";

import { CheckCircle2 } from "lucide-react";

const services = [
  {
    icon: "/service1.png",
    title: "Brand & Design",
    description: "We build your brand from scratch",
    features: [
      "Custom Logo Design",
      " Color Palette & Typography",
      "Business Card + Letterhead",
      "Mockups",
      "Brand Style Guidelines",
      "Brand Strategy",
    ],
  },
  {
    icon: "/service2.png",
    title: "Social Media Content",
    description: "We build your brand from scratch",
    features: [
      "Social Media Post Designs",
      "Highlight Covers + Story",
      "Templates",
      "Profile Branding (DP, Banner)",
      "Linkedin Carasoul",
      "Rebrand your profile",
    ],
  },
  {
    icon: "/service3.png",
    title: "UI/UX Design",
    description: "We build your brand from scratch",
    features: [
      "Custom Logo Design",
      " Color Palette & Typography",
      "Business Card + Letterhead",
      "Mockups",
      "Brand Style Guidelines",
      "Brand Strategy",
    ],
  },
  {
    icon: "/service4.png",
    title: "Website Development",
    description: "Your website should bring you clients, not just views.",
    features: [" Fully Responsive Website","Landing Pages","Contact Forms / WhatsApp","Portfolio / Blog","Fast & Secure Hosting Setup","Website Redesign (old → modern)" ],
  },
  {
    icon: "/service5.png",
    title: "Print & Packaging",
    description: "Anything your customers can touch  we make it premium.",
    features: [
      "Flyers & Brochures"," Posters & Banners", "Packaging & Labels"," Merchandise (T-shirts, Mugs etc.)", "Product Catalogs", "Event Invitations & Standees"
    ],
  },
  {
    icon: "/service6.png",
    title: "Business Doc Design",
    description: "Your business information should look smart & convincing.",
    features: [
     "Company Profiles & Pitch Decks","Cheat Sheets & Guides","Menus, Price Lists, Catalog Sheets","Case Study & Proposal Layouts","Certificates & Professional PDFs"
    ],
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-[#5AA8C5] py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className=" inline-block bg-white px-4 py-3 mb-4 shadow-sm main-btn">
            <div className="flex gap-3">
              <img src="/JM1.png" alt="" width={50} height={27} />
              <span className="text-teal-600 font-semibold text-sm">
                Our Services
              </span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl  mb-4 whatwedo">
            What <span className="text-blue-900">WE</span> Do
          </h2>
          <p className="servicetext text-lg max-w-2xl mx-auto">
            We help you scale and strike impact with brand, digital and creative
            solutions
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#1A3D6F] servicecard p-8 text-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-5xl mb-4 serviceicon">
                <img src={service.icon} alt="" />
              </div>
              <h3 className="text-xl mb-1 font-bold servicetitle">
                {service.title}
              </h3>
              <p className="text-teal-100 mb-4 leading-relaxed servicedesc">
                {service.description}
              </p>
              <div className="space-y-2">
                {service.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-sm text-white"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-white flex-shrink-0"
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
