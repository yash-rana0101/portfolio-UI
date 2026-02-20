'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader() {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const textRefs = useRef<HTMLSpanElement[]>([]);
  const linesRef = useRef<HTMLDivElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setTimeout(() => setIsLoading(false), 500);
        }
      });

      // Counter animation
      tl.to(counterRef.current, {
        innerHTML: 100,
        duration: 2.5,
        ease: 'power2.inOut',
        snap: { innerHTML: 1 },
        onUpdate: function () {
          if (counterRef.current) {
            counterRef.current.innerHTML = Math.ceil(parseFloat(counterRef.current.innerHTML)) + '%';
          }
        }
      });

      // Loading bar animation
      tl.from(linesRef.current[3], {
        scaleX: 0,
        duration: 2.5,
        ease: 'power2.inOut',
      }, 0);

      // Animate name letters - subtle entry
      tl.from(textRefs.current.slice(0, 9), {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.06,
        ease: 'power3.out',
      }, '-=2.2');

      // Animate subtitle - subtle entry
      tl.from(textRefs.current.slice(9, 12), {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
      }, '-=1.8');

      // Animate decorative lines
      tl.from(linesRef.current.slice(0, 3), {
        scaleX: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.inOut',
      }, '-=2');

      // Exit animation - fade out counter
      tl.to(counterRef.current, {
        scale: 1.2,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.in',
      }, '+=0.3');

      // Fade out loading bar
      tl.to(linesRef.current[3], {
        scaleX: 0,
        transformOrigin: 'right center',
        duration: 0.6,
        ease: 'power3.inOut',
      }, '-=0.4');

      // Fade out decorative lines
      tl.to(linesRef.current.slice(0, 3), {
        scaleX: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.inOut',
      }, '-=0.5');

      // Slide up the entire preloader while keeping text visible
      tl.to(preloaderRef.current, {
        yPercent: -100,
        duration: 1,
        ease: 'power4.inOut',
      }, '-=0.3');

    }, preloaderRef);

    return () => ctx.revert();
  }, []);

  if (!isLoading) return null;

  const name = "YASH RANA";

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden"
    >
      {/* Curved decorative element matching hero */}
      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10"
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M250 0 Q 400 200, 250 400 T 300 800"
          stroke="currentColor"
          strokeWidth="2"
          className="text-gray-400"
        />
        <path
          d="M950 0 Q 800 200, 950 400 T 900 800"
          stroke="currentColor"
          strokeWidth="2"
          className="text-gray-400"
        />
      </svg>

      {/* Decorative lines */}
      <div className="absolute inset-0 flex flex-col justify-center items-center space-y-6">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            ref={el => {
              if (el) linesRef.current[i] = el;
            }}
            className="w-full h-[1px] bg-gradient-to-r from-transparent via-gray-400 to-transparent"
            style={{
              opacity: 0.2 - i * 0.05,
              maxWidth: `${70 - i * 15}%`
            }}
          />
        ))}
      </div>

      {/* Counter in center */}
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <span
          ref={counterRef}
          className="text-6xl xs:text-7xl sm:text-8xl md:text-9xl font-bold text-black tracking-tight"
          style={{
            fontFamily: 'var(--font-inter)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          0%
        </span>
      </div>

      {/* Name animation - top */}
      <div className="absolute top-12 sm:top-16 md:top-20 left-0 right-0 flex justify-center z-10 px-4">
        <div className="flex overflow-hidden">
          {name.split('').map((char, i) => (
            <span
              key={i}
              ref={el => {
                if (el) textRefs.current[i] = el;
              }}
              className={`text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-black tracking-tighter ${char === ' ' ? 'w-2 sm:w-3 md:w-4 lg:w-6' : ''
                }`}
              style={{
                fontFamily: 'var(--font-poppins)',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>
      </div>

      {/* Subtitle - bottom */}
      <div className="absolute bottom-16 sm:bottom-20 md:bottom-24 left-0 right-0 flex justify-center z-10 px-4">
        <div className="flex overflow-hidden flex-wrap justify-center gap-x-2">
          {['Full Stack Developer', '&', 'Blockchain Engineer'].map((text, idx) => (
            <span
              key={idx}
              ref={el => {
                if (el) textRefs.current[name.length + idx] = el;
              }}
              className={`text-xs xs:text-sm sm:text-base md:text-lg font-medium text-gray-600 ${idx === 1 ? 'mx-1 sm:mx-2' : ''}`}
            >
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* Loading bar - bottom center */}
      <div className="absolute bottom-8 sm:bottom-10 md:bottom-12 left-1/2 -translate-x-1/2 w-48 sm:w-56 md:w-64 h-1 bg-gray-200 rounded-full overflow-hidden z-10">
        <div
          ref={el => {
            if (el) linesRef.current[3] = el;
          }}
          className="h-full bg-black origin-left"
        />
      </div>

      {/* Corner accents - minimal */}
      <div className="absolute top-0 left-0 w-24 h-24 border-t border-l border-gray-300" />
      <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-gray-300" />
      <div className="absolute bottom-0 left-0 w-24 h-24 border-b border-l border-gray-300" />
      <div className="absolute bottom-0 right-0 w-24 h-24 border-b border-r border-gray-300" />
    </div>
  );
}
