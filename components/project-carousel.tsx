"use client";

import type React from "react";

import { useEffect, useRef, useState } from "react";

const projects = [
  {
    id: 1,
    image: "/modern-branding-design.jpg",
  },
  {
    id: 2,
    image: "/digital-marketing-campaign.png",
  },
  {
    id: 3,
    image: "/website-redesign-interface.jpg",
  },
  {
    id: 4,
    image: "/mobile-app-interface.png",
  },
  {
    id: 5,
    image: "/print-design-campaign.jpg",
  },
  {
    id: 6,
    image: "/print-design-campaign.jpg",
  },
  {
    id: 7,
    image: "/print-design-campaign.jpg",
  },
  {
    id: 8,
    image: "/print-design-campaign.jpg",
  },
  {
    id: 9,
    image: "/print-design-campaign.jpg",
  },
  {
    id: 10,
    image: "/print-design-campaign.jpg",
  },
  {
    id: 11,
    image: "/print-design-campaign.jpg",
  },
  {
    id: 12,
    image: "/print-design-campaign.jpg",
  },
  {
    id: 13,
    image: "/print-design-campaign.jpg",
  }, {
    id: 14,
    image: "/print-design-campaign.jpg",
  }, {
    id: 15,
    image: "/print-design-campaign.jpg",
  }, {
    id: 16,
    image: "/print-design-campaign.jpg",
  }, {
    id: 17,
    image: "/print-design-campaign.jpg",
  }, {
    id: 18,
    image: "/print-design-campaign.jpg",
  }, {
    id: 19,
    image: "/print-design-campaign.jpg",
  }, {
    id: 20,
    image: "/print-design-campaign.jpg",
  }, {
    id: 21,
    image: "/print-design-campaign.jpg",
  }, {
    id: 20,
    image: "/print-design-campaign.jpg",
  },
];

export default function ProjectCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [dragCurrent, setDragCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };
  const DOT_COUNT = 5;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isMobile) return;
    setIsDragging(true);
    setDragStart(e.clientX);
    setIsAutoPlay(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || isMobile) return;
    setDragCurrent(e.clientX);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const diff = dragStart - dragCurrent;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setDragStart(e.touches[0].clientX);
    setIsAutoPlay(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setDragCurrent(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    const diff = dragStart - dragCurrent;
    if (Math.abs(diff) > 30) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  useEffect(() => {
    if (!isAutoPlay) return;

    autoPlayRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    }, 5000);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlay]);

  const getItemStyle = (index: number) => {
    const diff = (index - currentIndex + projects.length) % projects.length;

    // central card
    if (diff === 0) {
      return {
        transform: "translateX(0px) scale(1) rotate(0deg)",
        zIndex: 50,
        opacity: 1,
      };
    }
    // left and right 1st cards
    else if (diff === 1 || diff === projects.length - 1) {
      const side = diff === 1 ? 1 : -1;
      return {
        transform: `translateX(${side * 250}px) translateY(${-70}px) scale(0.85)`,
        zIndex: 40,
        opacity: 0.9,
      };
    }
    // left and right 2nd cards (farther away)
    else if (diff === 2 || diff === projects.length - 2) {
      const side = diff === 2 ? 1 : -1;
      return {
        transform: `translateX(${side * 420}px) translateY(${-130}px) scale(0.7) `,
        zIndex: 30,
        opacity: 0.6,
      };
    }
    // others (hidden)
    else {
      return {
        transform: "translateX(0px) scale(0) rotate(0deg)",
        zIndex: 0,
        opacity: 0,
      };
    }
  };

  // Mobile-only image slider
  if (isMobile) {
    return (
      <section className="bg-gradient-to-b from-cyan-100 to-cyan-50 py-12">
        <div
          ref={carouselRef}
          className="relative h-[450px] flex items-center justify-center overflow-visible cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(calc(-${currentIndex * 100}% + ${isDragging ? dragStart - dragCurrent : 0
                }px))`,
            }}
          >
            {projects.map((project) => (
              <div key={project.id} className="min-w-full px-2">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="absolute w-64 md:w-72 transition-all duration-500 ease-out hover:scale-105 hover:z-50"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Desktop view - original carousel
  return (
    <section className="bg-[#5aa8c5] py-20 md:py-32">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className=" inline-block bg-white px-4 py-3 mb-4 shadow-sm main-btn">
            <div className="flex gap-3">
              <img src="/JM1.png" alt="" width={50} height={27} />
              <span className="text-teal-600 font-semibold text-sm">
                Our Portfolio
              </span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl  mb-4 whatwedo">
            What <span className="text-blue-900">WE</span> Did
          </h2>
          <p className="servicetext  text-lg max-w-2xl mx-auto">
            Explore our latest projects and creative achievements
          </p>
        </div>

        {/* Carousel Container */}
        <div
          ref={carouselRef}
          className="relative pt-[130px] pb-[80px] mt-[-80px] h-100 md:h-[560px] flex items-center justify-center mb-12 overflow-hidden cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {projects.map((project, index) => {
            const style = getItemStyle(index);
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
                    <p className="text-teal-600 text-sm font-semibold mb-1">
                      {project.category}
                    </p>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 md:gap-8">
          <button
            onClick={prevSlide}
            className="p-2 md:p-3 bg-white rounded-full hover:bg-teal-50 transition shadow-md"
          >
            <svg
              className="w-6 h-6 text-[#1A3D6F]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <div className="flex gap-2">
            {Array.from({ length: DOT_COUNT }).map((_, index) => {
              const isActive = Math.floor(currentIndex / (projects.length / DOT_COUNT)) === index;

              return (
                <button
                  key={index}
                  onClick={() =>
                    goToSlide(Math.floor((projects.length / DOT_COUNT) * index))
                  }
                  className={`w-3 h-3 rounded-full transition-all ${isActive ? "bg-[#1A3D6F] w-8" : "bg-[#065A82] hover:bg-[#1A3D6F]"
                    }`}
                />
              );
            })}
          </div>


          <button
            onClick={nextSlide}
            className="p-2 md:p-3 bg-white rounded-full hover:bg-teal-50 transition shadow-md"
          >
            <svg
              className="w-6 h-6 text-[#1A3D6F]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        <div className="text-center mt-12 image4">
          <p className="text-gray-900 font-semibold mb-6 reply">
            We will reply in 24 hrs
            <br />
            <span className="text-sm text-gray-600 replytext">
              Only 2 slots left for new projects chat with
            </span>
          </p>
          <div className="flex">
            <button className="chatwithus px-6 py-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition font-semibold mr-4">
              Chat With Us
              <div className="flex chat"  >
                <img src="/Ellipse963.png" alt="" />
                <img src="/Ellipse963.png" alt="" />
                <img src="/Ellipse963.png" alt="" />
              </div>
            </button>
            <button className="moreproject px-6 py-2 border-2 border-teal-600 text-teal-600 rounded-full hover:bg-teal-50 transition font-semibold">
              More Projects{" "}
              <svg
                width="47"
                height="47"
                viewBox="0 0 47 47"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="23.0449" cy="23.0449" r="23.0449" fill="#1A3D6F" />
                <path
                  d="M15.7002 30.7531L31.1169 15.3364M31.1169 15.3364H17.2419M31.1169 15.3364V29.2114"
                  stroke="white"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
