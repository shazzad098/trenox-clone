// src/components/Hero.jsx

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight, Play, TrendingUp } from 'lucide-react';

// কার্ডের ডেটা (আগের মতোই)
const cryptoData = [
  { name: 'Ethereum (ETH)', rate: '13.65%', change: '+37.8%', color: 'text-cyan-400' },
  { name: 'BNB Chain', rate: '15.25%', change: '+37.8%', color: 'text-yellow-400' },
  { name: 'Polygon (Matic)', rate: '11.45%', change: '+37.8%', color: 'text-purple-400' },
  { name: 'Solana (Sir)', rate: '14.54%', change: '+37.8%', color: 'text-pink-400' },
];

const Hero = ({ isLoading }) => {
  const heroRef = useRef(null);

  // GSAP অ্যানিমেশন (আগের মতোই)
  useLayoutEffect(() => {
    if (!isLoading) {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ delay: 0.2 });
        tl.from(".hero-left > *", {
          opacity: 0,
          y: 30,
          stagger: 0.2,
          duration: 0.8,
          ease: "power3.out"
        })
        .from(".hero-right-card", {
          opacity: 0,
          x: 50,
          duration: 1,
          ease: "power3.out"
        }, "-=0.5");
      }, heroRef);
      return () => ctx.revert();
    }
  }, [isLoading]);

  return (
    <section 
      ref={heroRef} 
      // pt-24 কে pt-32 করা হলো, কারণ navbar এখন top-4 এ আছে
      className="relative min-h-screen w-full flex items-center justify-center pt-32 pb-12 overflow-hidden"
    >
      {/* === ভিডিও ব্যাকগ্রাউন্ড শুরু === */}
      <video
        src="/hero-bg.mp4" 
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover -z-20" 
      />

      <div className="absolute inset-0 w-full h-full bg-black/70 -z-10"></div>

      {/* মূল কন্টেন্ট গ্রিড (আগের মতোই) */}
      <div className="container mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-12 items-center">

        {/* --- বাম দিক: টেক্সট ও বাটন (আগের মতোই) --- */}
        <div className="flex flex-col gap-6 hero-left">
          <span className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full w-fit">
            <span className="w-2 h-2 bg-white rounded-full"></span>
            Introducing our insights
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Conqueror Your Trading Goals
          </h1>
          <p className="text-lg text-gray-300 max-w-lg">
            Customize your business journey effortlessly with Youflow's dashboard, 
            backed by a suite of powerful tools at your fingertips.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-lg font-semibold text-lg hover:bg-gray-200 transition-colors">
              Get Started
              <ArrowUpRight size={20} />
            </button>
            <button className="flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold text-lg hover:bg-orange-700 transition-colors">
              <Play size={20} />
              Learn More
            </button>
          </div>
        </div>

        {/* --- ডান দিক: ক্রিপ্টো কার্ড (আগের মতোই গ্ল্যাসি) --- */}
        <div className="hero-right-card">
          <div className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl p-6 space-y-4">
            
            {/* Card Header (আগের মতোই) */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                
                <div>
                  <h3 className="font-semibold text-lg">BSC/Cake</h3>
                  <p className="text-sm text-gray-400">PancakeSwap Token</p>
                </div>
              </div>
              <button className="border border-white/20 rounded-lg px-4 py-2 text-sm font-medium hover:bg-white/10 transition-colors">
                Trade
              </button>
            </div>

            {/* Main Value (আগের মতোই) */}
            <div className="my-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">
                893,475.20<span className="text-gray-400">$</span>
              </h2>
              <div className="flex items-center gap-2 text-green-400 font-medium">
                <TrendingUp size={16} />
                <span>2.45%</span>
                <span className="text-gray-400">+ 5.74</span>
              </div>
            </div>

            {/* Stats Grid (আগের মতোই গ্ল্যাসি) */}
            <div className="grid grid-cols-2 gap-4">
              {cryptoData.map((item) => (
                <div 
                  key={item.name} 
                  className="bg-white/5 backdrop-blur-lg p-4 rounded-lg border border-white/10"
                >
                  <p className="text-sm text-gray-400">{item.name}</p>
                  <p className={`text-lg font-bold ${item.color}`}>{item.rate}</p>
                  <p className="text-sm text-green-400">{item.change}</p>
                </div>
              ))}
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;