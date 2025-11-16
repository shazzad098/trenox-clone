// src/App.jsx

import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import WhyChooseUs from './components/WhyChooseUs';
import DashboardFeatures from './components/DashboardFeatures';
import CustomerSupport from './components/CustomerSupport';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Comparison from './components/Comparison';
import CallToAction from "./components/CallToAction";
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AuthPage from './components/AuthPage'; // ১. AuthPage ইম্পোর্ট করুন
import Lenis from '@studio-freight/lenis';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showAuthPage, setShowAuthPage] = useState(false); // ২. নতুন স্টেট

  // ... (Lenis এবং Preloader-এর useEffect কোড আগের মতোই থাকবে) ...
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000); 
    return () => clearTimeout(timer);
  }, []);


  return (
    <div className="text-white min-h-screen"> 
      
      <CustomCursor />
      {/* ৩. Navbar-এ onLoginClick প্রপ যোগ করুন */}
      <Navbar onLoginClick={() => setShowAuthPage(true)} /> 
      
      {isLoading && <Preloader />}

      <main className={isLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-500'}>
        <Hero isLoading={isLoading} /> 
        <Stats /> 
        <WhyChooseUs /> 
        <DashboardFeatures /> 
        <CustomerSupport />
        <Testimonials />
        <Pricing />
        <Comparison />
        <FAQ /> 
        <CallToAction /> 
      </main>
      
      <Footer /> 

      {/* ৪. showAuthPage স্টেট অনুযায়ী AuthPage রেন্ডার করুন */}
      {showAuthPage && <AuthPage onClose={() => setShowAuthPage(false)} />}
      
    </div>
  );
}

export default App;