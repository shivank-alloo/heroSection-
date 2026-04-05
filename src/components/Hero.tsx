"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  const letters = "WELCOME ITZFIZZ".split("");

  useEffect(() => {
    // Only run on client
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      // 1. Initial Load Animation
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-char", {
        y: 40,
        opacity: 0,
        stagger: 0.05,
        duration: 1,
      }).from(
        ".stat-box",
        {
          y: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
        },
        "-=0.6"
      );

      // 2. Scroll Animation
      // Ensure we don't calculate on 0 width
      const carWidth = 200; // approximate visually
      const roadWidth = window.innerWidth;
      const endX = roadWidth - carWidth;

      gsap.to(carRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          pin: trackRef.current,
        },
        x: endX,
        ease: "none",
        onUpdate: function () {
          if (!carRef.current) return;
          const carX = gsap.getProperty(carRef.current, "x") as number;
          const carCenterX = carX + carWidth / 2;

          gsap.set(trailRef.current, { width: carCenterX });

          const charElements = gsap.utils.toArray(
            ".hero-char"
          ) as HTMLElement[];
          
          charElements.forEach((char) => {
            const rect = char.getBoundingClientRect();
            // Assuming characters are centrally aligned, but their 'left' is accurate
            // Highlight when car passes the character's left boundary
            if (carCenterX > rect.left) {
              char.style.color = "#4ade80";
              char.style.textShadow = "0 0 15px rgba(74,222,128,0.5)";
            } else {
              char.style.color = "white";
              char.style.textShadow = "none";
            }
          });
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="h-[200vh] bg-[#0b0e14] relative">
      <div
        ref={trackRef}
        className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden"
      >
        <div className="z-10 flex flex-col items-center gap-12 sm:gap-20 pointer-events-none px-4">
          
          {/* Headline */}
          <h1
            ref={textRef}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-[0.1em] sm:tracking-[0.2em] md:tracking-[0.3em] flex flex-wrap justify-center gap-1 sm:gap-2 lg:gap-4 ml-[0.1em] sm:ml-[0.2em] md:ml-[0.3em]"
          >
            {letters.map((char, i) => (
              <span
                key={i}
                className={`hero-char transition-colors duration-[400ms] ease-out ${
                  char === " " ? "w-2 sm:w-4 md:w-8" : ""
                }`}
              >
                {char}
              </span>
            ))}
          </h1>

          {/* Stats below headline */}
          <div
            ref={statsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-7xl mx-auto"
          >
            <StatBox number="58%" text="Increase in pick up point use" />
            <StatBox number="23%" text="Decreased in customer phone calls" />
            <StatBox number="27%" text="Increase in point efficiency" />
            <StatBox number="40%" text="Platform operations growth" />
          </div>
        </div>

        {/* Road and Car positioned visually appealingly below */}
        <div className="absolute top-[80%] md:top-[75%] left-0 w-full h-px bg-slate-800 -translate-y-1/2 z-0 px-8">
          <div
            ref={trailRef}
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[3px] bg-green-400 shadow-[0_0_15px_rgba(74,222,128,0.7)] z-0 w-0"
            style={{ borderRadius: "0 2px 2px 0" }}
          ></div>
        </div>

        <Image
          ref={carRef}
          src="/car.png"
          alt="Car Animation Element"
          width={240}
          height={120}
          className="absolute top-[80%] md:top-[75%] left-0 z-20 drop-shadow-[0_20px_35px_rgba(0,0,0,0.5)] object-contain mix-blend-lighten brightness-110"
          style={{ transform: "translate(0, -50%) rotate(90deg)" }}
        />
      </div>
      
      {/* Some content to scroll into for testing layout */}
      <div className="h-screen bg-[#06080a] flex items-center justify-center text-slate-500 pb-20 pt-20 border-t border-slate-900">
          <p>End of Hero Section</p>
      </div>
    </div>
  );
}

function StatBox({ number, text }: { number: string; text: string }) {
  return (
    <div className="stat-box bg-slate-900/50 border border-slate-800/80 p-5 sm:p-7 rounded-2xl flex flex-col items-start gap-1 sm:gap-2 shadow-2xl backdrop-blur-md">
      <span className="text-3xl sm:text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-teal-400">
        {number}
      </span>
      <p className="text-slate-400 font-medium text-xs sm:text-sm md:text-base leading-snug">
        {text}
      </p>
    </div>
  );
}
