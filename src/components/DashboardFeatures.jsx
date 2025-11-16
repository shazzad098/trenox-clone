// src/components/DashboardFeatures.jsx

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import TiltCard from './TiltCard'; // ১. TiltCard ইম্পোর্ট করুন

// ফিচার কার্ডের ডেটা (আগের মতোই)
const featuresData = [
  {
    title: "Real-Time Market Insight",
    description: "At Trenox, we ensure fast, reliable payouts with robust model and verified proof on blockchain and social media.",
    videoSrc: "/videos/dash-1.mp4"
  },
  {
    title: "Advanced Account Analysis",
    description: "Customize your business journey effortlessly with Trenox dashboard",
    videoSrc: "/videos/dash-2.mp4"
  },
  {
    title: "Portofolio Management",
    description: "Easily break your business journey with your Trenox dashboard!",
    videoSrc: "/videos/dash-3.mp4"
  },
  {
    title: "Advanced Charting Tools",
    description: "At Trenox, we ensure fast, reliable payouts with verified proof on blockchain and social media.",
    videoSrc: "/videos/dash-4.mp4"
  }
];

const DashboardFeatures = () => {
  const sectionRef = useRef(null);

  // GSAP অ্যানিমেশন (আগের মতোই)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".dashboard-heading", {
        opacity: 0, y: 50, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" }
      });

      gsap.from(".feature-card-wrapper", { // wrapper-কে অ্যানিমেট করুন
        opacity: 0, y: 70, duration: 1, ease: "power3.out", stagger: 0.2,
        scrollTrigger: { trigger: ".features-grid", start: "top 85%" }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-zinc-900 py-20 text-white">
      <div className="container mx-auto max-w-7xl px-4 flex flex-col items-center">
        
        {/* হেডিং (আগের মতোই) */}
        <div className="text-center mb-16">
          <span className="dashboard-heading inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-sm text-gray-300">
            Our Features
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          </span>
          <h2 className="dashboard-heading text-4xl md:text-5xl font-bold mt-4 max-w-2xl">
            Our Powerfull Dashboard Enable Over 234.000 Analytics Everyday
          </h2>
        </div>

        {/* === পরিবর্তন এখানে === */}
        {/* ফিচার কার্ড গ্রিড (লেআউট পরিবর্তন করা হয়েছে) */}
        <div className="features-grid w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuresData.map((feature, index) => {
            
            // ২. ছবির মতো লেআউট [Tall, Short], [Short, Tall]
            const layoutClass = (index === 0 || index === 3) 
              ? 'md:row-span-2' // প্রথম ও শেষ কার্ডটি লম্বা
              : 'md:row-span-1'; // মাঝের দুটি কার্ড ছোট

            return (
              // ৩. প্রতিটি কার্ডকে TiltCard দিয়ে wrap করুন
              <TiltCard key={feature.title}>
                <div 
                  // ৪. layoutClass এখানে যোগ করুন
                  className={`feature-card-wrapper bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 h-full flex flex-col ${layoutClass}`}
                >
                  <h3 className="text-2xl font-bold">{feature.title}</h3>
                  <p className="text-gray-400 mt-2 mb-4">{feature.description}</p>
                  
                  {/* ভিডিও কন্টেইনার (flex-grow দিয়ে বাকি জায়গা পূর্ণ করুন) */}
                  <div className="rounded-lg overflow-hidden border border-white/10 mt-auto flex-grow h-full">
                    <video 
                      src={feature.videoSrc}
                      autoPlay loop muted playsInline
                      className="w-full h-full object-cover" // h-full গুরুত্বপূর্ণ
                    />
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default DashboardFeatures;