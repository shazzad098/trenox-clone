// src/components/Stats.jsx

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Star } from 'lucide-react';

// লোগো ডেটা
const logos = [
  "Logoipsum", "Logoipsum", "Logoipsum", "Logoipsum", 
  "Logoipsum", "Logoipsum", "Logoipsum", "Logoipsum",
];

// statsData কম্পোনেন্টের বাইরে নেওয়া হয়েছে
const statsData = [
  { endValue: 230, suffix: "+", label: "Countries" },
  { endValue: 32, suffix: "K+", label: "Qualified Analysis" },
  { endValue: 320, suffix: "+", label: "Traders" },
  { endValue: 27, suffix: "K", label: "Virtual Strategies" },
  { endValue: 320, suffix: "M+", label: "Performance Fee" },
];

const Stats = () => {
  const statsSectionRef = useRef(null);
  const statRefs = useRef([]);

  // GSAP কাউন্ট-আপ অ্যানিমেশন
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: statsSectionRef.current,
          start: "top 80%", 
        }
      });

      tl.from(".stat-item, .review-bar", {
        opacity: 0,
        y: 50,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
      });

      // সবগুলো স্ট্যাট একসাথে অ্যানিমেট করার জন্য
      const animations = statsData.map((stat, index) => {
        let proxy = { value: 0 };
        
        return gsap.to(proxy, {
          value: stat.endValue,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            if (statRefs.current[index]) {
              statRefs.current[index].textContent = Math.round(proxy.value);
            }
          },
        });
      });

      // সব অ্যানিমেশন একসাথে শুরু হবে
      tl.add(animations, "-=0.5");

    }, statsSectionRef); 

    return () => ctx.revert();
  }, []); 

  // রেফ অ্যারে সেটআপ করার ফাংশন
  const addToRefs = (el) => {
    if (el && !statRefs.current.includes(el)) {
      statRefs.current.push(el);
    }
  };

  return (
    <section 
      ref={statsSectionRef} 
      className="bg-zinc-900 py-20 text-white overflow-hidden" 
    >
      <div className="container mx-auto max-w-7xl px-4 flex flex-col items-center gap-12">
        
        {/* --- ১. রিভিউ বার --- */}
        <div className="review-bar bg-white/5 backdrop-blur-lg border border-white/10 rounded-lg p-3 px-4 flex items-center gap-4">
          <span className="font-medium">Excellent</span>
          <div className="flex gap-1">
            <Star size={18} className="fill-green-500 text-green-500" />
            <Star size={18} className="fill-green-500 text-green-500" />
            <Star size={18} className="fill-green-500 text-green-500" />
            <Star size={18} className="fill-green-500 text-green-500" />
            <Star size={18} className="fill-green-500 text-green-500" />
          </div>
          <span className="font-semibold text-gray-300">Nietzsche</span>
        </div>

        {/* --- ২. স্ট্যাটস গ্রিড --- */}
        <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4">
          {statsData.map((stat, index) => (
            <div 
              key={stat.label}
              className={`stat-item flex flex-col items-center text-center 
                          ${index < 4 ? 'md:border-r' : ''} border-gray-700`}
            >
              <h3 className="text-4xl md:text-5xl font-bold text-orange-500">
                <span ref={addToRefs}>0</span>{stat.suffix}
              </h3>
              <p className="text-gray-300 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* --- ৩. লোগো Marquee --- */}
        <div className="w-full flex flex-col items-center gap-8 mt-12">
          <p className="text-gray-200">Trusted by 240+ Companies</p>
          
          <div className="w-full overflow-hidden">
            <div className="marquee-track flex w-max gap-16">
              {[...logos, ...logos].map((logo, index) => (
                <div key={index} className="text-gray-500 text-2xl font-medium">
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Stats;