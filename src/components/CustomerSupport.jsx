// src/components/CustomerSupport.jsx

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

// ফ্ল্যাগ ডেটা (ছবি অনুযায়ী)
const languages = [
  { name: 'Sweden', flag: '🇸🇪' },
  { name: 'United Kingdom', flag: '🇬🇧' },
  { name: 'Germany', flag: '🇩🇪' },
  { name: 'Italian', flag: '🇮🇹' },
  { name: 'American', flag: '🇺🇸' },
  { name: 'China', flag: '🇨🇳' },
  { name: 'Indonesian', flag: '🇮🇩' },
  { name: 'Japanesse', flag: '🇯🇵' },
  { name: 'Czech', flag: '🇨🇿' },
  { name: 'Russian', flag: '🇷🇺' },
  { name: 'Europe', flag: '🇪🇺' }, // ইউরোপিয়ান ইউনিয়নের ফ্ল্যাগ
  { name: 'Korean', flag: '🇰🇷' },
  { name: 'Turkey', flag: '🇹🇷' },
];

const CustomerSupport = () => {
  const sectionRef = useRef(null);

  // GSAP অ্যানিমেশন
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // হেডিং এবং সাব-হেডিং ফেড-ইন
      gsap.from(".customer-support-heading, .customer-support-subheading", {
        opacity: 0,
        y: 50,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%", // সেকশনটি ৮০% ভিউপোর্টে এলে
        }
      });

      // ফ্ল্যাগ বাটনগুলো ফেড-ইন এবং স্কেল-আপ
      gsap.from(".flag-button", {
        opacity: 0,
        scale: 0.8, // ছোট থেকে বড় হবে
        y: 20,
        stagger: 0.08, // এক এক করে আসবে
        duration: 0.7,
        ease: "back.out(1.7)", // একটি বাউন্সি ইফেক্ট
        scrollTrigger: {
          trigger: ".flag-grid", // গ্রিডটি ভিউপোর্টে এলে
          start: "top 85%",
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-zinc-900 py-20 text-white overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 flex flex-col items-center">
        
        {/* ট্যাগ */}
        <span className="customer-support-subheading inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-sm text-gray-300 mb-8">
          Languages
          <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
        </span>

        {/* হেডিং */}
        <h2 className="customer-support-heading text-4xl md:text-5xl font-bold text-center max-w-2xl mb-16">
          Customer Support In 18 Languages
        </h2>

        {/* ফ্ল্যাগ বাটন গ্রিড */}
        <div className="flag-grid w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {languages.map((lang, index) => (
            <button 
              key={index} 
              className="flag-button flex items-center justify-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-3 text-lg font-medium hover:bg-white/10 transition-colors"
            >
              <span className="text-2xl">{lang.flag}</span> {/* ফ্ল্যাগ ইমোজি */}
              <span>{lang.name}</span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CustomerSupport;