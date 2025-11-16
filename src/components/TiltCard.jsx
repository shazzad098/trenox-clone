// src/components/TiltCard.jsx

import React, { useRef } from 'react';
import { gsap } from 'gsap';

const TiltCard = ({ children }) => {
  const cardRef = useRef(null); // পুরো কার্ডের ref
  const ANGLE = 20; // টিল্ট কতটা হবে (আপনার স্যাম্পলে 40 ছিল, 20 একটু সফট)

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const { offsetWidth: w, offsetHeight: h, offsetLeft, offsetTop } = card;
    
    // ইভেন্টটি কার্ডের সাপেক্ষে পেতে (e.nativeEvent ব্যবহার করা ভালো)
    const xPos = e.nativeEvent.pageX - offsetLeft;
    const yPos = e.nativeEvent.pageY - offsetTop;

    // আপনার দেওয়া JS লজিক অনুযায়ী
    const y = (xPos - w * 0.5) / w * ANGLE;
    const x = (1 - (yPos - h * 0.5)) / h * ANGLE;

    gsap.to(card, {
      rotationY: y,
      rotationX: x,
      duration: 0.5,
      ease: "power1.out",
    });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    // GSAP দিয়ে স্মুথভাবে রিসেট করুন
    gsap.to(card, {
      rotationY: 0,
      rotationX: 0,
      duration: 1,
      ease: "elastic.out(1, 0.3)", // একটি বাউন্সি রিসেট ইফেক্ট
    });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        // 3D ইফেক্টের জন্য perspective দরকার
        perspective: '400px',
        // টিল্ট ইফেক্টটি স্মুথ রাখার জন্য
        willChange: 'transform'
      }}
    >
      {children}
    </div>
  );
};

export default TiltCard;