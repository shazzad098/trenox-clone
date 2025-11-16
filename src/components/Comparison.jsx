// src/components/Comparison.jsx

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

// টেবিলের ডেটা
const comparisonData = [
  { feature: 'Broker Backed', starter: 'Unlimited', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Rapid Evaluation', starter: '3', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Max Allocation', starter: 'Unlimited', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Minimum Trading Days', starter: '1K', pro: '10K', enterprise: 'Custom' },
];

const Comparison = () => {
  const sectionRef = useRef(null);

  // GSAP অ্যানিমেশন
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // হেডিং অ্যানিমেশন
      gsap.from(".comparison-heading", {
        opacity: 0,
        y: 50,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
      
      // টেবিলের সারি অ্যানিমেশন
      gsap.from(".comparison-row", {
        opacity: 0,
        y: 40,
        stagger: 0.15, // প্রতিটি সারি এক এক করে আসবে
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".comparison-table",
          start: "top 85%",
        }
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-zinc-950 py-20 text-white overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 flex flex-col items-center">
        
        {/* হেডিং */}
        <h2 className="comparison-heading text-4xl md:text-5xl font-bold text-center mb-4">
          How We Compare?
        </h2>
        <p className="comparison-heading text-lg text-gray-400 text-center max-w-xl mb-16">
          Our financial management platform is transforming the way people manage their money. 
          Here's what some of our users have to say about their experience
        </p>

        {/* তুলনামূলক টেবিল */}
        <div className="comparison-table w-full max-w-5xl bg-black/30 border border-white/10 rounded-2xl p-4">
          <div className="grid grid-cols-4 gap-2">
            
            {/* টেবিল হেডার */}
            <div className="comparison-row text-lg font-semibold text-gray-400 p-4 rounded-lg">Feature</div>
            <div className="comparison-row text-center text-lg font-semibold text-white p-4 rounded-lg 
                            bg-gradient-to-r from-orange-500 to-orange-700">Starter</div>
            <div className="comparison-row text-center text-lg font-semibold p-4 rounded-lg">Pro</div>
            <div className="comparison-row text-center text-lg font-semibold p-4 rounded-lg">Enterprises</div>

            {/* টেবিল বডি (ডেটা ম্যাপ করে) */}
            {comparisonData.map((row) => (
              <React.Fragment key={row.feature}>
                {/* ফিচার সেল (গ্ল্যাসি) */}
                <div className="comparison-row bg-white/5 backdrop-blur-lg border border-white/10 p-4 rounded-lg text-lg font-medium flex items-center">
                  {row.feature}
                </div>
                {/* ডেটা সেল (গ্ল্যাসি) */}
                <div className="comparison-row bg-white/5 backdrop-blur-lg border border-white/10 p-4 rounded-lg text-lg text-center flex items-center justify-center">
                  {row.starter}
                </div>
                <div className="comparison-row bg-white/5 backdrop-blur-lg border border-white/10 p-4 rounded-lg text-lg text-center flex items-center justify-center">
                  {row.pro}
                </div>
                <div className="comparison-row bg-white/5 backdrop-blur-lg border border-white/10 p-4 rounded-lg text-lg text-center flex items-center justify-center">
                  {row.enterprise}
                </div>
              </React.Fragment>
            ))}
            
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Comparison;