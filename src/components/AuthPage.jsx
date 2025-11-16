// src/components/AuthPage.jsx

import React, { useState, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

const AuthPage = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true); // ডিফল্টভাবে লগইন কার্ড দেখাবে
  const pageRef = useRef(null);
  const cardContainerRef = useRef(null); // কার্ড কন্টেইনারের জন্য ref

  // পুরো পেজ লোড হওয়ার অ্যানিমেশন
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(pageRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.5,
        ease: "power3.out"
      });
      // প্রথম কার্ড লোড অ্যানিমেশন
      gsap.from(cardContainerRef.current, {
        opacity: 0,
        y: 50,
        duration: 0.7,
        ease: "power3.out",
        delay: 0.2
      });
    }, pageRef);
    return () => ctx.revert();
  }, []); // শুধু একবার রান হবে

  // লগইন/সাইনআপ কার্ড পরিবর্তনের অ্যানিমেশন
  useLayoutEffect(() => {
    if (cardContainerRef.current) {
      // নতুন কার্ডটি ফেড-ইন হবে
      gsap.from(cardContainerRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.5,
        ease: "power3.out"
      });
    }
  }, [isLogin]); // isLogin স্টেট পরিবর্তন হলেই এই অ্যানিমেশন রান হবে

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(isLogin ? "Login Submitted" : "Signup Submitted");
  };

  // লগইন কার্ড রেন্ডার করার ফাংশন
  const renderLoginCard = () => (
    <div 
      className="auth-card bg-gradient-to-br from-white/5 to-transparent backdrop-blur-lg border border-white/10 rounded-2xl p-8 w-full max-w-md"
    >
      <h2 className="text-3xl font-bold text-white mb-4 text-center">Login</h2>
      <p className="text-gray-300 text-center mb-8">Access your YouFlow account</p>
      <form onSubmit={handleSubmit} className="w-full space-y-6">
        <div className="relative">
          <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="email" 
            placeholder="Email Address" 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500" 
            required 
          />
        </div>
        <div className="relative">
          <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500" 
            required 
          />
        </div>
        <button 
          type="submit" 
          className="w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 to-orange-700 hover:from-orange-600 hover:to-orange-800 text-white font-semibold text-xl px-6 py-3 rounded-xl shadow-lg transition-all duration-300"
        >
          Login <ArrowRight size={20} />
        </button>
      </form>
      <p className="text-gray-400 mt-8 text-center">
        Don't have an account? {' '}
        <button onClick={() => setIsLogin(false)} className="text-orange-500 hover:underline font-medium">
          Sign Up
        </button>
      </p>
    </div>
  );

  // সাইনআপ কার্ড রেন্ডার করার ফাংশন
  const renderSignUpCard = () => (
    <div 
      className="auth-card bg-gradient-to-br from-white/5 to-transparent backdrop-blur-lg border border-white/10 rounded-2xl p-8 w-full max-w-md"
    >
      <h2 className="text-3xl font-bold text-white mb-4 text-center">Sign Up</h2>
      <p className="text-gray-300 text-center mb-8">Create your new YouFlow account</p>
      <form onSubmit={handleSubmit} className="w-full space-y-6">
        <div className="relative">
          <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Full Name" 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500" 
            required 
          />
        </div>
        <div className="relative">
          <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="email" 
            placeholder="Email Address" 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500" 
            required 
          />
        </div>
        <div className="relative">
          <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500" 
            required 
          />
        </div>
        {/* 👇 পরিবর্তন: সাইনআপ বাটনের স্টাইল (ছবি অনুযায়ী) */}
        <button 
          type="submit" 
          className="w-full inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-xl px-6 py-3 rounded-xl shadow-lg transition-all duration-300"
        >
          Sign Up <ArrowRight size={20} />
        </button>
      </form>
      <p className="text-gray-400 mt-8 text-center">
        Already have an account? {' '}
        <button onClick={() => setIsLogin(true)} className="text-orange-500 hover:underline font-medium">
          Login
        </button>
      </p>
    </div>
  );

  return (
    <div 
      ref={pageRef}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
    >
      {/* একটি মাত্র কার্ড দেখানোর জন্য কন্টেইনার */}
      <div ref={cardContainerRef} className="relative w-full max-w-md mx-auto">
        {isLogin ? renderLoginCard() : renderSignUpCard()}
      </div>

      {/* বন্ধ করার বাটন (স্ক্রিনের উপরে ডানদিকে) */}
      {onClose && (
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
        >
          {/* SVG Close Icon */}
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      )}
    </div>
  );
};

export default AuthPage;