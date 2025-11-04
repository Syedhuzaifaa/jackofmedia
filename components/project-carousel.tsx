"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

const projects = [
  {
    id: 1,
    title: "Modern Branding",
    category: "Brand Design",
    image: "/modern-branding-design.jpg",
  },
  {
    id: 2,
    title: "Digital Marketing",
    category: "Social Media",
    image: "/digital-marketing-campaign.png",
  },
  {
    id: 3,
    title: "Website Redesign",
    category: "UI/UX Design",
    image: "/website-redesign-interface.jpg",
  },
  {
    id: 4,
    title: "App Interface",
    category: "Mobile Design",
    image: "/mobile-app-interface.png",
  },
  {
    id: 5,
    title: "Print Campaign",
    category: "Print Design",
    image: "/print-design-campaign.jpg",
  },
]

export default function ProjectCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState(0)
  const [dragCurrent, setDragCurrent] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null)
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlay(false)
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isMobile) return
    setIsDragging(true)
    setDragStart(e.clientX)
    setIsAutoPlay(false)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || isMobile) return
    setDragCurrent(e.clientX)
  }

  const handleMouseUp = () => {
    if (!isDragging) return
    setIsDragging(false)

    const diff = dragStart - dragCurrent
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide()
      } else {
        prevSlide()
      }
    }
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setDragStart(e.touches[0].clientX)
    setIsAutoPlay(false)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setDragCurrent(e.touches[0].clientX)
  }

  const handleTouchEnd = () => {
    const diff = dragStart - dragCurrent
    if (Math.abs(diff) > 30) {
      if (diff > 0) {
        nextSlide()
      } else {
        prevSlide()
      }
    }
  }

  useEffect(() => {
    if (!isAutoPlay) return

    autoPlayRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length)
    }, 5000)

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current)
    }
  }, [isAutoPlay])

  const getItemStyle = (index: number) => {
    const diff = (index - currentIndex + projects.length) % projects.length

    if (diff === 0) {
      return {
        transform: "translateX(0) scale(1)",
        zIndex: 30,
        opacity: 1,
      }
    } else if (diff === 1 || diff === projects.length - 1) {
      const side = diff === 1 ? 1 : -1
      return {
        transform: `translateX(${side * 140}px) scale(0.7)`,
        zIndex: 20,
        opacity: 0.6,
      }
    } else if (diff === 2 || diff === projects.length - 2) {
      const side = diff === 2 ? 1 : -1
      return {
        transform: `translateX(${side * 260}px) scale(0.5)`,
        zIndex: 10,
        opacity: 0.3,
      }
    } else {
      return {
        transform: "translateX(400px) scale(0.4)",
        zIndex: 0,
        opacity: 0,
      }
    }
  }

  // Mobile-only image slider
  if (isMobile) {
    return (
      <section className="bg-gradient-to-b from-cyan-100 to-cyan-50 py-12">
        <div
          ref={carouselRef}
          className="w-full overflow-hidden cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(calc(-${currentIndex * 100}% + ${isDragging ? dragStart - dragCurrent : 0}px))`,
            }}
          >
            {projects.map((project) => (
              <div key={project.id} className="min-w-full px-2">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-80 object-cover rounded-xl select-none"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Desktop view - original carousel
  return (
    <section className="bg-gradient-to-b from-cyan-100 to-cyan-50 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-white px-4 py-2 rounded-full mb-4 shadow-sm">
            <span className="text-teal-600 font-semibold text-sm">Our Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What WE Did</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our latest projects and creative achievements
          </p>
        </div>

        {/* Carousel Container */}
        <div
          ref={carouselRef}
          className="relative h-96 md:h-[450px] flex items-center justify-center mb-12 overflow-hidden cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {projects.map((project, index) => {
            const style = getItemStyle(index)
            return (
              <div
                key={project.id}
                className="absolute w-80 md:w-96 transition-all duration-500 ease-out hover:shadow-2xl"
                style={style}
                onClick={() => !isDragging && goToSlide(index)}
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-64 md:h-72 object-cover"
                    draggable={false}
                  />
                  <div className="p-4 md:p-6">
                    <p className="text-teal-600 text-sm font-semibold mb-1">{project.category}</p>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900">{project.title}</h3>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 md:gap-8">
          <button
            onClick={prevSlide}
            className="p-2 md:p-3 bg-white rounded-full hover:bg-teal-50 transition shadow-md"
          >
            <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex gap-2">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? "bg-teal-600 w-8" : "bg-teal-300 hover:bg-teal-400"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-2 md:p-3 bg-white rounded-full hover:bg-teal-50 transition shadow-md"
          >
            <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">View More Projects</p>
          <p className="text-gray-900 font-semibold mb-6">
            We Will Reply in 24 Hrs
            <br />
            <span className="text-sm text-gray-600">Only 2 Slots Left For New Projects Chat With Us</span>
          </p>
          <button className="px-6 py-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition font-semibold mr-4">
            Chat With Us
          </button>
          <button className="px-6 py-2 border-2 border-teal-600 text-teal-600 rounded-full hover:bg-teal-50 transition font-semibold">
            ↗
          </button>
        </div>
      </div>
    </section>
  )
}
