// src/components/Preloader.jsx

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Preloader = () => {
  const preloaderRef = useRef(null);

  useLayoutEffect(() => {
    // GSAP Timeline দিয়ে অ্যানিমেশনটি কন্ট্রোল করবো
    const tl = gsap.timeline();
    const preloader = preloaderRef.current;
    
    // অ্যানিমেশন:
    tl.to(preloader.querySelector(".preloader-text"), {
      opacity: 1,
      y: 0,
      stagger: 0.1, // অক্ষরগুলো এক এক করে আসবে
      ease: "power3.out",
    })
    .to(preloader.querySelector(".preloader-text"), {
      opacity: 0,
      y: -30,
      stagger: 0.1,
      ease: "power3.in",
      delay: 1, // ১ সেকেন্ড দেরি করে ফেড-আউট শুরু হবে
    })
    .to(preloader, {
      yPercent: -100, // পুরো প্রি-লোডার স্ক্রিনটি উপরের দিকে স্লাইড হয়ে যাবে
      duration: 1.2,
      ease: "power3.inOut",
    });

  }, []);

  // 'T', 'R', 'E', 'N', 'O', 'X' লেখাকে অ্যানিমেশনের জন্য আলাদা span-এ ভাগ করা
  const text = "TRENOX";

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900 text-white"
    >
      <div className="preloader-text-container overflow-hidden">
        <div className="preloader-text flex text-4xl md:text-6xl font-bold">
          {text.split("").map((char, index) => (
            <span
              key={index}
              className="inline-block opacity-0"
              style={{ transform: "translateY(50px)" }} // শুরুতে নিচে থাকবে
            >
              {char}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Preloader;