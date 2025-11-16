// src/components/Pricing.jsx

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { CheckCircle2, User } from 'lucide-react'; // আইকন

// প্রাইসিং প্ল্যান ডেটা (আগের মতোই)
const plans = [
  {
    title: 'Starter',
    icon: User,
    price: 480,
    isPopular: true, 
    description: 'Customize your business experience with Trenox\'s easy dashboard.',
    features: [
      'Streamlined project management',
      'Advanced analytics capabilities',
      'Real-time collaboration features',
      'Robust security protocols',
      'User-friendly onboarding process',
    ],
  },
  {
    title: 'Pro',
    icon: User,
    price: 1200,
    isPopular: false,
    description: 'Adapt your operations with Trenox\'s powerful dashboard features.',
    features: [
      'Optimized communication tools',
      'Customizable dashboards',
      'Intuitive task tracking',
      'Data visualization enhancements',
      'Mobile application integration',
    ],
  },
  {
    title: 'Enterprises', 
    icon: User,
    price: 3000,
    isPopular: false,
    description: 'Streamline your management with Trenox\'s efficient dashboard.',
    features: [
      'Improved user interface design',
      'Integrative third-party support',
      'Cross-platform accessibility',
      'Comprehensive reporting tools',
      'Feedback and review systems',
    ],
  },
];

const Pricing = () => {
  const sectionRef = useRef(null);

  // GSAP অ্যানিমেশন (আগের মতোই)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pricing-heading", {
        opacity: 0, y: 50, stagger: 0.1, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" }
      });
      gsap.from(".pricing-card", {
        opacity: 0, y: 70, scale: 0.9, stagger: 0.2, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".pricing-grid", start: "top 85%" }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    // 👇 পরিবর্তন ১: ব্যাকগ্রাউন্ডে গ্রেডিয়েন্ট যোগ করা হয়েছে
    <section 
      ref={sectionRef} 
      className="bg-gradient-to-b from-zinc-900 to-zinc-950 py-20 text-white overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl px-4 flex flex-col items-center">
        
        {/* হেডিং (আগের মতোই) */}
        <span className="pricing-heading inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-sm text-gray-300 mb-4">
          Pricing Plan
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
        </span>
        <h2 className="pricing-heading text-4xl md:text-5xl font-bold text-center max-w-2xl mb-16">
          Discover The Perfect Fit For Your Business
        </h2>

        {/* প্রাইসিং কার্ড গ্রিড */}
        <div className="pricing-grid w-full grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div 
              key={plan.title}
              // 👇 পরিবর্তন ২: কার্ডের গ্ল্যাসি ইফেক্ট উন্নত করা হয়েছে
              className={`pricing-card bg-gradient-to-br from-white/10 to-transparent backdrop-blur-lg border rounded-3xl p-8 flex flex-col
                          ${plan.isPopular ? 'border-orange-500/50' : 'border-white/10'}`}
            >
              {/* "Most Popular" ট্যাগ (আগের মতোই) */}
              {plan.isPopular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-600 px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              )}

              {/* কার্ড হেডার (আগের মতোই) */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-orange-600/20 rounded-lg">
                  <plan.icon size={24} className="text-orange-500" />
                </div>
                <h3 className="text-2xl font-semibold">{plan.title}</h3>
              </div>

              {/* প্রাইস (আগের মতোই) */}
              <div className="my-4">
                <span className="text-5xl font-bold">${plan.price}</span>
                <span className="text-gray-400 text-lg"> /per month</span>
              </div>
              <p className="text-gray-300 mb-6">{plan.description}</p>
              
              {/* ফিচার লিস্ট (আগের মতোই) */}
              <div className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-orange-500 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              {/* বাটন (আগের মতোই) */}
              <button 
                className={`w-full mt-auto px-6 py-3 rounded-xl text-lg font-semibold transition-all duration-300
                            ${plan.isPopular 
                              ? 'bg-gradient-to-r from-orange-500 to-orange-700 hover:from-orange-600 hover:to-orange-800 text-white' 
                              : 'bg-white/10 hover:bg-white/20 text-white'}`}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Pricing;