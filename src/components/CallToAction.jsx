// src/components/CallToAction.jsx

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight } from 'lucide-react'; // আইকন

const CallToAction = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-element", {
        opacity: 0,
        y: 50,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="bg-zinc-950 py-20 text-white overflow-hidden flex items-center justify-center" // ব্যাকগ্রাউন্ড এবার সলিড ডার্ক
    >
      <div 
        className="relative w-full max-w-5xl mx-auto min-h-[450px] p-6 rounded-[2.5rem] flex flex-col items-center justify-center text-center
                   bg-gradient-to-br from-white/5 to-transparent backdrop-blur-lg border border-white/10" // গ্ল্যাসি বক্স
        style={{
          boxShadow: '0 0 80px rgba(255,100,0,0.2), inset 0 0 20px rgba(255,255,255,0.05)', // ছবির মতো শ্যাডো
        }}
      >
        {/* মাঝের হালকা গ্লো - ছবির মতো */}
        <div 
          className="absolute inset-0 z-0 opacity-20"
          style={{
            background: 'radial-gradient(circle at center, rgba(255, 120, 0, 0.2) 0%, transparent 50%)',
            pointerEvents: 'none',
          }}
        ></div>

        {/* কনটেন্ট */}
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          
          {/* ট্যাগ */}
          <span className="cta-element inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-sm text-gray-300 mb-6">
            Introducing our Insights
            <div className="w-2 h-2 bg-white rounded-full"></div> {/* সাদা ডট */}
          </span>

          {/* হেডিং */}
          <h2 className="cta-element text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Become A Landlord In A Few Clicks
          </h2>

          {/* ডেসক্রিপশন */}
          <p className="cta-element text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            Sign up in minutes and begin building your wealth by investing in property fractions starting at just $50.
          </p>

          {/* বাটন */}
          <button className="cta-element inline-flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 to-orange-700 hover:from-orange-600 hover:to-orange-800 text-white font-semibold text-xl px-8 py-4 rounded-xl shadow-lg transition-all duration-300">
            Get Started
            <ArrowUpRight size={24} />
          </button>

        </div>
      </div>
    </section>
  );
};

export default CallToAction;