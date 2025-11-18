"use client";

import { useEffect, useRef, useState } from "react";

interface ClipboardData {
  title: string;
  description: string;
}

const clipboardItems: ClipboardData[] = [
  {
    title: "48 HOURS",
    description: "Get your first draft within 48 hours no time wasted",
  },
  {
    title: "Unlimited Revisions",
    description: "We break it, you own it, satisfaction guaranteed",
  },
];

export default function HeroSection() {
  const leftClipboardRef = useRef<HTMLDivElement>(null);
  const rightClipboardRef = useRef<HTMLDivElement>(null);
  const leftPinRef = useRef<HTMLDivElement>(null);
  const rightPinRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // const velocityRef = useRef({ left: { x: 0, y: 0 }, right: { x: 0, y: 0 } });
  // const positionRef = useRef({ left: { x: 0, y: 0 }, right: { x: 0, y: 0 } });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return; // 👈 Prevent animation before mount

    const animationDelay = 200; // increased slightly for stability

    setTimeout(() => {
      // Left clipboard animation
      // if (leftClipboardRef.current) {
      //   leftClipboardRef.current.animate(
      //     [
      //       { transform: "translateX(-150px) rotateZ(15deg)", opacity: 0 },
      //       { transform: "translateX(0) rotateZ(-8deg)", opacity: 1 },
      //     ],
      //     {
      //       duration: 1000,
      //       easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      //       fill: "forwards",
      //     }
      //   );
      // }

      // Right clipboard animation
      // if (rightClipboardRef.current) {
      //   rightClipboardRef.current.animate(
      //     [
      //       { transform: "translateX(150px) rotateZ(-15deg)", opacity: 0 },
      //       { transform: "translateX(0) rotateZ(8deg)", opacity: 1 },
      //     ],
      //     {
      //       duration: 1000,
      //       easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      //       fill: "forwards",
      //     }
      //   );
      // }

      // Left pin animation
      setTimeout(() => {
        if (leftPinRef.current) {
          leftPinRef.current.animate(
            [
              {
                transform: "translate(-80px, -100px) rotate(-45deg) scale(0.3)",
                opacity: 0,
              },
              {
                transform: "translate(-40px, -50px) rotate(-20deg) scale(1.1)",
                opacity: 1,
              },
              {
                transform: "translate(0, 0) rotate(0deg) scale(1)",
                opacity: 1,
              },
            ],
            {
              duration: 800,
              easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
              fill: "forwards",
            }
          );
        }
      }, 300);

      // Right pin animation
      setTimeout(() => {
        if (rightPinRef.current) {
          rightPinRef.current.animate(
            [
              {
                transform: "translate(80px, -100px) rotate(45deg) scale(0.3)",
                opacity: 0,
              },
              {
                transform: "translate(40px, -50px) rotate(20deg) scale(1.1)",
                opacity: 1,
              },
              {
                transform: "translate(0, 0) rotate(0deg) scale(1)",
                opacity: 1,
              },
            ],
            {
              duration: 800,
              easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
              fill: "forwards",
            }
          );
        }
      }, 300);
    }, animationDelay);

    // Interactive movement
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const pullStrength = 0.02;

      const targetVelLeft = {
        x: (e.clientX - centerX) * pullStrength,
        y: (e.clientY - centerY) * pullStrength,
      };
      const targetVelRight = {
        x: (e.clientX - centerX) * pullStrength,
        y: (e.clientY - centerY) * pullStrength,
      };

      velocityRef.current.left.x +=
        (targetVelLeft.x - velocityRef.current.left.x) * 0.1;
      velocityRef.current.left.y +=
        (targetVelLeft.y - velocityRef.current.left.y) * 0.1;
      velocityRef.current.right.x +=
        (targetVelRight.x - velocityRef.current.right.x) * 0.1;
      velocityRef.current.right.y +=
        (targetVelRight.y - velocityRef.current.right.y) * 0.1;

      positionRef.current.left.x += velocityRef.current.left.x;
      positionRef.current.left.y += velocityRef.current.left.y;
      positionRef.current.right.x += velocityRef.current.right.x;
      positionRef.current.right.y += velocityRef.current.right.y;

      positionRef.current.left.x *= 0.98;
      positionRef.current.left.y *= 0.98;
      positionRef.current.right.x *= 0.98;
      positionRef.current.right.y *= 0.98;

      if (leftClipboardRef.current) {
        leftClipboardRef.current.style.transform = `translateX(${positionRef.current.left.x}px) translateY(${positionRef.current.left.y}px) rotateZ(-8deg)`;
      }

      if (rightClipboardRef.current) {
        rightClipboardRef.current.style.transform = `translateX(${positionRef.current.right.x}px) translateY(${positionRef.current.right.y}px) rotateZ(8deg)`;
      }
    };

    const handleScroll = () => {
      velocityRef.current.left.y -= 0.5;
      velocityRef.current.right.y -= 0.5;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mounted]);

  return (
    <section className="relative min-h-screen bg-[#5AA8C5] from-cyan-400 via-cyan-300 to-cyan-200  hero-section">
      <div className="h-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[600px] flex items-center justify-center">
        {/* Left Clipboard */}
        <div
          ref={leftClipboardRef}
          className="absolute left-0 md:left-8 lg:left-0 z-20"
          style={{ opacity: mounted ? 1 : 0 }}
        >
          <div className="relative w-55 h-48">
            <div
              ref={leftPinRef}
              className="absolute -top-10 left-13 z-30"
              style={{ opacity: mounted ? 1 : 0 }}
            >
              <img src="/pin1.png" alt="pin" />
            </div>
            <div className="clip">
              <div className="absolute clipboard top-0 left-0 bg-white rounded-2xl shadow-2xl p-6 w-full h-full flex flex-col justify-center items-center border-2 border-gray-100">
                <div className="text-center">
                  <svg width="28" height="28" class="mb-2" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_276_130)"><path d="M10.5619 7.80236L10.2257 9.98232C9.78258 10.3035 9.63385 10.9084 9.90516 11.4003C10.1988 11.9326 10.8682 12.1259 11.4002 11.8324C11.4208 11.821 11.4373 11.8057 11.457 11.7932L15.3446 12.572C15.6064 12.6317 15.8607 12.4949 15.9121 12.2677C15.9638 12.0401 15.7931 11.8076 15.5316 11.7483L11.964 10.8436C11.9604 10.6717 11.9211 10.4982 11.8323 10.3373C11.7372 10.1649 11.6004 10.0325 11.444 9.9363L11.6524 7.94321C11.6868 7.68206 11.4699 7.4386 11.1684 7.39951C10.8678 7.3606 10.5957 7.54065 10.5619 7.80236Z" fill="#1A3C6F"></path><path d="M17.874 7.00514C17.7046 6.69806 17.3184 6.58647 17.0113 6.75584C16.7043 6.92521 16.5927 7.31137 16.762 7.61842C17.6604 9.24779 17.8125 11.0806 17.3343 12.7376C16.855 14.3941 15.7484 15.8632 14.1192 16.762C12.4899 17.6604 10.6571 17.8125 9.00007 17.3343C7.34345 16.8548 5.87444 15.7483 4.97561 14.1192C4.07724 12.4899 3.92503 10.6568 4.40333 9.0001C4.88289 7.34348 5.9893 5.87444 7.61842 4.97561C8.80236 4.3229 10.0943 4.06579 11.3478 4.15702L11.2467 4.88573C11.2358 4.96456 11.2661 5.04413 11.3269 5.09585C11.3876 5.14736 11.4703 5.16522 11.5468 5.14171L13.3808 4.58306C13.5211 4.58637 13.6578 4.54554 13.7694 4.46443L14.5983 4.21203C14.6857 4.18564 14.7492 4.11068 14.7621 4.02056C14.7743 3.93024 14.7335 3.84089 14.6564 3.7916L11.9731 2.0673C11.9054 2.02418 11.8212 2.01827 11.7487 2.05173C11.6763 2.08484 11.6256 2.15305 11.6146 2.23221L11.5226 2.89584C10.0061 2.77045 8.436 3.07424 7.00514 3.86368C3.13625 5.99814 1.7301 10.8631 3.86368 14.7325C5.99815 18.6014 10.8631 20.0076 14.7325 17.874C18.6014 15.7395 20.0076 10.8745 17.874 7.00514Z" fill="#1A3C6F"></path></g><defs><clipPath id="clip0_276_130"><rect width="16" height="16" fill="white" transform="translate(14.0103) rotate(61.1211)"></rect></clipPath></defs></svg>
                  <div className="text-3xl font-bold mb-2 card-head">48 HOURS</div>
                  <div className="text-sm leading-tight card-text">
                    Get your first draft within 48 hours no time wasted
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 hero-text">
            <span className="text-white">We turn </span>
            <span className="text-blue-900">ideas</span>
            <br />
            <span className="text-blue-900">into </span>
            <span className="text-blue-900">visuals.</span>
          </h1>

          <p className="text-white text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Creating visuals that not only stand out, but truly connect with your audience.
          </p>

          <button className="px-8 py-3 bg-blue-900 text-white rounded-full font-bold text-lg hover:bg-blue-950 transition inline-flex items-center gap-2 connectbtn">
            LET&apos;S CONNECT
          </button>
        </div>

        {/* Right Clipboard */}
        <div
          ref={rightClipboardRef}
          className="absolute right-0 md:right-8 lg:right-0 z-20"
          style={{ opacity: mounted ? 1 : 0 }}
        >
          <div className="relative w-55 h-48">
            <div
              ref={rightPinRef}
              className="absolute -top-10 left-17 z-30"
              style={{ opacity: mounted ? 1 : 0 }}
            >
              <img src="/pin2.png" alt="pin" />
            </div>
            <div className="clip2">
              <div className="absolute clipboard top-0 left-0 bg-white rounded-2xl shadow-2xl p-6 w-full h-full flex flex-col justify-center items-center border-2 border-gray-100">
                <div className="text-center">
                  <svg width="28" height="28" class="mb-2" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_276_120)"><path d="M3.77979 7.49274L3.77979 12.1127C3.77979 13.4494 4.31076 14.7314 5.25593 15.6766C6.20112 16.6218 7.48309 17.1527 8.81978 17.1527H17.4298" stroke="#1B3B6F" stroke-linecap="round" stroke-linejoin="round"></path><path d="M1.25977 10.0127L3.77977 7.49274L6.29977 10.0127" stroke="#1B3B6F" stroke-linecap="round" stroke-linejoin="round"></path><path d="M17.2198 13.3727V8.75272C17.2198 7.41605 16.6888 6.13407 15.7436 5.1889C14.7984 4.24371 13.5165 3.71274 12.1798 3.71274L3.56982 3.71274" stroke="#1B3B6F" stroke-linecap="round" stroke-linejoin="round"></path><path d="M19.7402 10.8527L17.2202 13.3727L14.7002 10.8527" stroke="#1B3B6F" stroke-linecap="round" stroke-linejoin="round"></path></g><defs><clipPath id="clip0_276_120"><rect width="21" height="21" fill="white"></rect></clipPath></defs></svg>
                  <div className="text-3xl font-bold mb-2 card-head">   Unlimited Revisions</div>
                  <div className="text-sm leading-tight card-text">
                    We break it, you own it, satisfaction guaranteed
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <div
          ref={rightClipboardRef}
          className="absolute right-0 md:right-8 lg:right-0 z-20"
          style={{ opacity: mounted ? 1 : 0 }}
        >
          <div className="relative w-55 h-48">
            <div
              ref={rightPinRef}
              className="absolute -top-10 right-16 z-30"
              style={{ opacity: mounted ? 1 : 0 }}
            >
              <img src="/pin2.png" alt="pin" />
            </div>
<div className="clip">

            <div className="bg-white clipboard rounded-2xl shadow-2xl p-6 w-full h-full flex flex-col justify-center items-center border-2 border-gray-100">
              <div className="text-center">
                <svg width="28" height="28" class="mb-2" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_276_120)"><path d="M3.77979 7.49274L3.77979 12.1127C3.77979 13.4494 4.31076 14.7314 5.25593 15.6766C6.20112 16.6218 7.48309 17.1527 8.81978 17.1527H17.4298" stroke="#1B3B6F" stroke-linecap="round" stroke-linejoin="round"></path><path d="M1.25977 10.0127L3.77977 7.49274L6.29977 10.0127" stroke="#1B3B6F" stroke-linecap="round" stroke-linejoin="round"></path><path d="M17.2198 13.3727V8.75272C17.2198 7.41605 16.6888 6.13407 15.7436 5.1889C14.7984 4.24371 13.5165 3.71274 12.1798 3.71274L3.56982 3.71274" stroke="#1B3B6F" stroke-linecap="round" stroke-linejoin="round"></path><path d="M19.7402 10.8527L17.2202 13.3727L14.7002 10.8527" stroke="#1B3B6F" stroke-linecap="round" stroke-linejoin="round"></path></g><defs><clipPath id="clip0_276_120"><rect width="21" height="21" fill="white"></rect></clipPath></defs></svg>
                <div className="text-3xl font-bold text-blue-900 mb-2 card-head">
                  Unlimited Revisions
                </div>
                <div className="text-sm text-gray-600 leading-tight card-text">
                  We break it, you own it, satisfaction guaranteed
                </div>
              </div>
            </div>
            </div>
          </div>
        </div> */}
      </div>

      {/* Global Vision Section */}
      <div className="bg-[#1B3B6F] text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="items-center flex">
            <div className="w-[75%]">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Global Vision,<br />
                <span className="text-cyan-300">Creative Soul.</span>
              </h2>
            </div>
            <p className="text-lg text-gray-200 globalp">
              Jack of Media is a Karachi-based creative studio crafting bold, minimal,
              and meaningful brand identities. We turn ambitious ideas into distinctive
              digital experiences that help startups and businesses grow globally.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
