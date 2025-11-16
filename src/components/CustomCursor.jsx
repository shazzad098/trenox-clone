// src/components/CustomCursor.jsx

import React, { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);

  useLayoutEffect(() => {
    const cursor = cursorRef.current;
    
    // মাউস মুভমেন্ট অনুসরণ করার জন্য GSAP
    const onMouseMove = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4, // স্মুথ মুভমেন্টের জন্য
        ease: "power3.out",
      });
    };

    window.addEventListener('mousemove', onMouseMove);

    // --- হোভার ইফেক্ট (লিঙ্ক বা বাটনের ওপর গেলে বড় হওয়া) ---
    
    // সব hoverable এলিমেন্ট সিলেক্ট করুন
    const hoverElements = document.querySelectorAll('a, button, [data-hoverable="true"]');

    const onMouseEnter = () => {
      gsap.to(cursor, {
        scale: 3, // ৩ গুণ বড় হবে
        duration: 0.3,
        ease: "power3.out",
      });
    };

    const onMouseLeave = () => {
      gsap.to(cursor, {
        scale: 1, // স্বাভাবিক আকারে ফিরে আসবে
        duration: 0.3,
        ease: "power3.out",
      });
    };

    hoverElements.forEach((el) => {
      el.addEventListener('mouseenter', onMouseEnter);
      el.addEventListener('mouseleave', onMouseLeave);
    });

    // ক্লিনআপ ফাংশন
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      hoverElements.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-3 h-3 bg-white rounded-full z-[100] pointer-events-none"
      style={{
        // GSAP transform দিয়ে পজিশনিং হবে, কিন্তু প্রাথমিক অফসেটের জন্য
        transform: "translate(-50%, -50%)", 
      }}
    ></div>
  );
};

export default CustomCursor;