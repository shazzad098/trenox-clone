// src/components/Testimonials.jsx

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Star } from 'lucide-react'; // রেটিং স্টার-এর জন্য

// টেস্টোমনিয়াল ডেটা (কিছু স্যাম্পল)
// ভালো ফলাফলের জন্য অন্তত ৮-১০টি ডেটা রাখুন
const testimonialsData = [
  {
    name: 'Liam Everhart',
    img: 'https://randomuser.me/api/portraits/men/1.jpg', // প্লেসহোল্ডার ইমেজ
    rating: 5,
    text: '"Youflow has totally changed the way we handle transactions. Everything just clicks, and we\'ve seen some awesome improvements..."',
    date: 'April 10, 2024'
  },
  {
    name: 'Carmen Waters',
    img: 'https://randomuser.me/api/portraits/women/2.jpg',
    rating: 5,
    text: '"The Youflow platform has revolutionized our transaction processes. Everything flows seamlessly now, and we\'ve experienced..."',
    date: 'June 12, 2024'
  },
  {
    name: 'Carole Kiehn',
    img: 'https://randomuser.me/api/portraits/women/3.jpg',
    rating: 5,
    text: '"Customer support is top-notch, and the platform itself fits seamlessly into our workflow. Highly recommend it for growing teams."',
    date: 'July 10, 2024'
  },
  {
    name: 'Sophie Ahmed',
    img: 'https://randomuser.me/api/portraits/women/4.jpg',
    rating: 5,
    text: '"The automation tools they provide tasks so much easier. It feels like we\'re a core member—without the overhead!"',
    date: 'June 10, 2024'
  },
  {
    name: 'Figo Nath',
    img: 'https://randomuser.me/api/portraits/men/5.jpg',
    rating: 5,
    text: '"We\'ve reduced project delivery times by nearly 40% since integrating their solution. It\'s intuitive, efficient, and reliable."',
    date: 'May 10, 2024'
  },
  {
    name: 'Alex Johnson',
    img: 'https://randomuser.me/api/portraits/men/6.jpg',
    rating: 5,
    text: '"A game-changer for our financial management. The dashboard is clean, and the insights are incredibly valuable."',
    date: 'Jan 15, 2024'
  },
];

// একটি হেল্পার ফাংশন যা রেটিং অনুযায়ী স্টার রেন্ডার করে
const renderStars = (rating) => {
  return Array.from({ length: rating }).map((_, i) => (
    <Star key={i} size={16} className="fill-yellow-500 text-yellow-500" />
  ));
};

const Testimonials = () => {
  const sectionRef = useRef(null);

  // GSAP অ্যানিমেশন (শুধু হেডিং-এর জন্য)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-heading", {
        opacity: 0,
        y: 50,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-zinc-900 py-20 text-white overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4">
        
        {/* হেডিং সেকশন */}
        <div className="mb-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="testimonial-heading inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-sm text-gray-300 mb-4">
              Testimonials
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            </span>
            <h2 className="testimonial-heading text-4xl md:text-5xl font-bold">
              What Clients Think <br /> About Our Services
            </h2>
          </div>
          <p className="testimonial-heading text-lg text-gray-400">
            Our financial management platform is transforming the way people manage their money. Here's what some of our users have to say about their experience.
          </p>
        </div>
      </div>

      {/* Marquee সেকশন */}
      {/* Marquee-এর জন্য দুটি সারি তৈরি করা হচ্ছে। 
        একটি `marquee-left` (বাম দিকে যাবে)
        অন্যটি `marquee-right` (ডান দিকে যাবে)
      */}
      <div className="flex flex-col gap-4">
        
        {/* সারি ১ (বাম দিকে যাবে) */}
        <div className="w-full overflow-hidden">
          <div className="marquee-track-left flex w-max gap-4">
            {/* ডেটা দুইবার ডুপ্লিকেট করা হয়েছে সিমলেস লুপের জন্য */}
            {[...testimonialsData, ...testimonialsData].map((item, index) => (
              <TestimonialCard key={`left-${index}`} item={item} />
            ))}
          </div>
        </div>
        
        {/* সারি ২ (ডান দিকে যাবে) */}
        <div className="w-full overflow-hidden">
          <div className="marquee-track-right flex w-max gap-4">
            {/* ডেটা দুইবার ডুপ্লিকেট করা হয়েছে */}
            {[...testimonialsData.slice().reverse(), ...testimonialsData.slice().reverse()].map((item, index) => (
              <TestimonialCard key={`right-${index}`} item={item} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

// আলাদা কার্ড কম্পোনেন্ট
const TestimonialCard = ({ item }) => (
  <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 w-[350px] md:w-[450px] flex-shrink-0">
    {/* কার্ড হেডার */}
    <div className="flex items-center gap-3 mb-4">
      <img src={item.img} alt={item.name} className="w-12 h-12 rounded-full border-2 border-white/20" />
      <div>
        <h4 className="font-semibold text-lg">{item.name}</h4>
        <div className="flex">{renderStars(item.rating)}</div>
      </div>
    </div>
    {/* কার্ড বডি */}
    <p className="text-gray-300 text-lg mb-4">{item.text}</p>
    <span className="text-gray-500">{item.date}</span>
  </div>
);

export default Testimonials;