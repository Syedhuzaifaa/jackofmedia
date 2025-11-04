import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import ServicesSection from "@/components/services-section"
import PricingSection from "@/components/pricing-section"
import ProjectCarousel from "@/components/project-carousel"
import ContactSection from "@/components/contact-section"
import WhyChooseSection from "@/components/why-choose-section"
import BrandDetailsSection from "@/components/brand-details-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="bg-background">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <PricingSection />
      <ProjectCarousel />
      <ContactSection />
      <WhyChooseSection />
      <BrandDetailsSection />
      <Footer />
    </main>
  )
}
