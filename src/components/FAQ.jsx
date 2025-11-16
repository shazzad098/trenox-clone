// src/components/FAQ.jsx

import React, { useState, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown, ChevronUp } from 'lucide-react'; // আইকন

// FAQ ডেটা
const faqData = [
  {
    question: 'Who is Trenox for?',
    answer: 'Trenox is a modern messaging and automation platform designed for traders and financial businesses. It helps you centralize customer conversations, automate workflows, and stay responsive across channels — including Instagram, WhatsApp, SMS, and more.'
  },
  {
    question: 'What is Trenox?',
    answer: 'Trenox is a comprehensive financial management platform offering real-time market insights, advanced account analysis, portfolio management, and robust charting tools, all designed to optimize your trading and business operations.'
  },
  {
    question: 'Does Trenox support multiple team members?',
    answer: 'Yes, our "Pro" and "Enterprises" plans support multiple team members with collaborative features, role-based access control, and streamlined communication tools to enhance team productivity.'
  },
  {
    question: 'What channels can I connect with Trenox?',
    answer: 'You can connect a wide range of channels, including Instagram, WhatsApp, SMS, email, and more, allowing you to manage all customer interactions from a single, unified dashboard.'
  },
  {
    question: 'Can I use Trenox on mobile?',
    answer: 'Yes, Trenox offers mobile application integration (available on our "Pro" plan and above) so you can manage your operations, respond to customers, and track analytics on the go.'
  }
];

const FAQ = () => {
  // প্রথম প্রশ্নটি ডিফল্টভাবে খোলা থাকবে (ছবি অনুযায়ী)
  const [openIndex, setOpenIndex] = useState(0); 
  const sectionRef = useRef(null);

  // প্রশ্ন খোলা বা বন্ধ করার ফাংশন
  const toggleFAQ = (index) => {
    // যদি খোলা প্রশ্নটিতেই আবার ক্লিক করা হয়, তবে সেটি বন্ধ হবে (null)
    // অন্যথায় নতুন প্রশ্নটি খুলবে
    setOpenIndex(openIndex === index ? null : index);
  };

  // GSAP অ্যানিমেশন
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // হেডিং অ্যানিমেশন
      gsap.from(".faq-heading", {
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
      
      // accordion আইটেম অ্যানিমেশন
      gsap.from(".faq-item", {
        opacity: 0,
        y: 50,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".faq-list",
          start: "top 85%",
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-zinc-950 py-20 text-white overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-16 items-start">
        
        {/* বাম দিক: হেডিং */}
        <div className="sticky top-24"> {/* হেডিংটি স্ক্রলের সাথে আটকে থাকবে */}
          <span className="faq-heading inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-sm text-gray-300 mb-4">
            FAQ
            <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
          </span>
          <h2 className="faq-heading text-5xl md:text-7xl font-bold">
            Frequently Asked
            <br />
            {/* ছবির মতো "Questions" লেখাটি অন্য কালারে */}
            <span className="text-gray-500">Questions</span>
          </h2>
        </div>

        {/* ডান দিক: Accordion লিস্ট */}
        <div className="faq-list space-y-4">
          {faqData.map((item, index) => (
            <div 
              key={index} 
              // গ্ল্যাসি স্টাইল
              className="faq-item bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6"
            >
              <button 
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left gap-4"
              >
                <h3 className="text-xl font-semibold">{item.question}</h3>
                {/* আইকন (ছবি অনুযায়ী) */}
                <div className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full transition-colors
                                ${openIndex === index ? 'bg-orange-600' : 'bg-black/30'}`}
                >
                  {openIndex === index ? (
                    <ChevronUp size={20} />
                  ) : (
                    <ChevronDown size={20} className="text-gray-400" />
                  )}
                </div>
              </button>
              
              {/* উত্তর (Smooth Transition দিয়ে) */}
              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-96 pt-4' : 'max-h-0' // max-h দিয়ে খোলা/বন্ধ করা
                }`}
              >
                <p className="text-gray-300 text-lg leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default FAQ;