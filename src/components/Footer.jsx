// src/components/Footer.jsx

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';

const Footer = () => {
  const footerRef = useRef(null);

  // GSAP অ্যানিমেশন
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // প্রতিটি কলামকে আলাদাভাবে অ্যানিমেট করুন
      gsap.from(".footer-element", {
        opacity: 0,
        y: 50,
        stagger: 0.15, // এক এক করে আসবে
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%", // ফুটারটি ৯০% ভিউপোর্টে এলে
        }
      });
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer 
      ref={footerRef} 
      className="relative bg-zinc-950 text-gray-400 py-20 overflow-hidden border-t border-white/10"
    >
      {/* ১. স্পার্কল ব্যাকগ্রাউন্ড */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="sparkle-background-footer"></div>
      </div>
      <style jsx>{`
        .sparkle-background-footer {
          position: absolute;
          width: 300%; height: 300%;
          top: -100%; left: -100%;
          background: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.2) 1px,
            transparent 1px
          );
          background-size: 30px 30px; /* স্পার্কল একটু দূরে দূরে */
          animation: sparkle-move 120s linear infinite; /* আরও ধীরে */
          opacity: 0.04; /* হালকা */
          pointer-events: none;
          will-change: transform;
        }
        @keyframes sparkle-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(-33.33%, -33.33%); }
        }
      `}</style>
      
      <div className="container mx-auto max-w-7xl px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-12">
          
          {/* কলাম ১: লোগো ও নিউজলেটার (বেশি চওড়া) */}
          <div className="footer-element lg:col-span-2">
            {/* লোগো প্লেসহোল্ডার */}
            <h3 className="text-2xl font-bold text-white mb-4">YouFlow</h3> 
            <p className="max-w-md">
              Customize your business journey effortlessly with Trenox dashboard, 
              backed by a suite of powerful tools at your fingertips.
            </p>
            <h4 className="text-2xl font-semibold text-white mt-10 mb-4">
              Subscribe To Our Newsletter
            </h4>
            <form className="relative max-w-md">
              <input 
                type="email" 
                placeholder="Enter email address"
                // গ্ল্যাসি ইনপুট (ছবি অনুযায়ী)
                className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-5 pr-14 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
              />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-600/50 hover:bg-orange-600/80 p-2 rounded-full transition-colors"
              >
                <ArrowRight size={20} className="text-white" />
              </button>
            </form>
          </div>

          {/* কলাম ২: Quick Links */}
          <div className="footer-element">
            <h5 className="text-lg font-semibold text-white">Quick Links</h5>
            <ul className="space-y-3 mt-4">
              <li><a href="#" className="hover:text-white transition-colors text-orange-500">Home</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Career</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* কলাম ৩: Resources & Social */}
          <div className="footer-element">
            <h5 className="text-lg font-semibold text-white">Resources</h5>
            <ul className="space-y-3 mt-4">
              <li><a href="#" className="hover:text-white transition-colors">Blog and News</a></li>
            </ul>
            
            <h5 className="text-lg font-semibold text-white mt-8">Social</h5>
            <ul className="space-y-3 mt-4">
              <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
            </ul>
          </div>

          {/* কলাম ৪: Legal Information */}
          <div className="footer-element">
            <h5 className="text-lg font-semibold text-white">Legal Information</h5>
            <ul className="space-y-3 mt-4">
              <li><a href="#" className="hover:text-white transition-colors">Style Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">License</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pass Protected</a></li>
              <li><a href="#" className="hover:text-white transition-colors">404</a></li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;