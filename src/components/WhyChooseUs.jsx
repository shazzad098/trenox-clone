// src/components/WhyChooseUs.jsx

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Fingerprint, Wallet, Calendar } from 'lucide-react';

// ফিচার ডেটা
const features = [
  {
    id: '01',
    title: 'Quick And Reliable Payouts',
    description: 'No waiting games. Our system is optimized for speed — ensuring your payouts land fast, without unnecessary delays or manual processing.',
    icon: Fingerprint,
    iconBg: 'bg-orange-600/20'
  },
  {
    id: '02',
    title: 'Up To 90% Profit Split',
    description: 'You trade, you earn. We believe in rewarding skill, not taking advantage of it. Get one of the highest profit splits in the industry — up to 90%, directly to you.',
    icon: Wallet,
    iconBg: 'bg-green-600/20'
  },
  {
    id: '03',
    title: 'Weekly Payout Options',
    description: 'At Trenox, we provide rapid and trustworthy payouts, reinforced by verified evidence on blockchain and social media.',
    icon: Calendar,
    iconBg: 'bg-blue-600/20'
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null); // পুরো সেকশনের জন্য ref
  const featureRefs = useRef([]); // প্রতিটি ফিচার কার্ডের জন্য ref অ্যারে

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // সেকশনের হেডিং এবং সাব-হেডিং ফেড-ইন
      gsap.from(".why-choose-us-heading", {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%", // যখন সেকশনের ৮০% ভিউপোর্টে আসে
          // markers: true,
        }
      });
      gsap.from(".why-choose-us-subheading", {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
        delay: 0.2, // হেডিং-এর পর আসবে
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });

      // প্রতিটি ফিচার কার্ডের জন্য অ্যানিমেশন
      featureRefs.current.forEach((feature, index) => {
        gsap.from(feature, {
          opacity: 0,
          y: 70, // নিচ থেকে স্লাইড হয়ে আসবে
          duration: 1,
          ease: "power3.out",
          delay: index * 0.1, // প্রতিটি কার্ড একটু দেরি করে আসবে
          scrollTrigger: {
            trigger: feature, // প্রতিটি কার্ড নিজেই তার অ্যানিমেশন ট্রিগার করবে
            start: "top 85%", // যখন কার্ডের ৮৫% ভিউপোর্টে আসে
            // markers: true,
          }
        });
      });

    }, sectionRef); // সেকশনের ভেতরে স্কোপ করুন

    return () => ctx.revert(); // ক্লিনআপ
  }, []);

  return (
    <section ref={sectionRef} className="bg-zinc-900 py-20 text-white">
      <div className="container mx-auto max-w-7xl px-4">
        {/* হেডিং */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
          <h2 className="why-choose-us-heading text-4xl md:text-5xl font-bold max-w-lg">
            Why Choose Us?
          </h2>
          <p className="why-choose-us-subheading text-lg text-gray-400 max-w-sm">
            Backed by a suite of powerful tools at your fingertips.
          </p>
        </div>

        {/* ফিচার লিস্ট */}
        <div className="space-y-12">
          {features.map((feature, index) => (
            <div 
              key={feature.id} 
              ref={(el) => (featureRefs.current[index] = el)} // প্রতিটি কার্ডে ref যোগ করুন
              className="grid md:grid-cols-2 gap-8 md:gap-16 items-start border-b border-white/10 pb-12 last:border-b-0 last:pb-0"
            >
              {/* বাম দিক: নম্বর ও টাইটেল */}
              <div className="flex flex-col gap-2">
                <span className="text-xl font-bold text-gray-500">{feature.id}</span>
                <h3 className="text-3xl font-bold mt-2">{feature.title}</h3>
              </div>

              {/* ডান দিক: আইকন ও ডেসক্রিপশন */}
              <div className="flex items-start gap-6">
                <div className={`p-3 rounded-full ${feature.iconBg}`}>
                  <feature.icon size={24} className="text-white" />
                </div>
                <p className="text-lg text-gray-300 max-w-lg">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;