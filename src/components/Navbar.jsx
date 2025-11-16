// src/components/Navbar.jsx
import { ShoppingCart, LogIn } from 'lucide-react';

// 👇 onLoginClick প্রপ গ্রহণ করুন
const Navbar = ({ onLoginClick }) => { 
  return (

    <nav 
      className="fixed top-4 left-1/2 -translate-x-1/2 w-full max-w-6xl z-40 text-white rounded-2xl"
    >
      <div className="relative px-6 py-4 flex justify-between items-center">
        
        {/* Left Side: Logo & Links */}
        <div className="flex items-center gap-8">
          {/* Logo Placeholder */}
          <a href="#" className="text-2xl font-bold">
            YouFlow
          </a>
          
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Home</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Pages</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">About</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Features</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
          </div>
        </div>

        {/* Right Side: Buttons */}
        <div className="flex items-center gap-4">
          <button className="text-gray-300 hover:text-white transition-colors">
            <ShoppingCart size={20} />
          </button>
          {/* 👇 Login বাটনে onClick ইভেন্ট যোগ করুন */}
          <button 
            onClick={onLoginClick} // এইখানে ক্লিক করলে AuthPage দেখাবে
            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
          >
            <LogIn size={18} />
            Login
          </button>
        </div>

      </div>

      <div 
        className="absolute inset-0 -z-10 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl"
      ></div>
    </nav>
  );
};

export default Navbar;