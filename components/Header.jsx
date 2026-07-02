"use client";

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex items-center justify-between py-6 px-8 max-w-7xl mx-auto w-full relative z-50"
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="relative w-8 h-8 flex items-center justify-center">
             <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
               <path d="M8 4V28H14V18C14 14.6863 16.6863 12 20 12H24V6H20C15.5817 6 12 9.58172 12 14V4H8Z" fill="#635BFF"/>
               <circle cx="22" cy="6" r="4" fill="#E8B0FE"/>
             </svg>
          </div>
          <span className="text-[22px] font-semibold text-gray-900 tracking-tight">HealPoint</span>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-gray-600">
          <Link href="#" className="text-gray-900">Home</Link>
          <Link href="#" className="hover:text-gray-900 transition-colors">About Us</Link>
          <Link href="#" className="hover:text-gray-900 transition-colors">Services</Link>
          <Link href="#" className="hover:text-gray-900 transition-colors">Doctors</Link>
          <Link href="#" className="hover:text-gray-900 transition-colors">Patient Stories</Link>
          <Link href="#" className="hover:text-gray-900 transition-colors">Blog</Link>
          <Link href="#" className="hover:text-gray-900 transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          {/* Button */}
          <button className="hidden md:block px-6 py-2.5 rounded-full border border-gray-300 text-sm font-medium text-gray-800 hover:bg-gray-50 transition-colors">
            Find a Doctor
          </button>

          {/* Hamburger Icon */}
          <button 
            className="lg:hidden flex flex-col items-center justify-center w-10 h-10 gap-1.5 z-50 relative"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            <span className={`block w-6 h-0.5 bg-gray-900 transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-gray-900 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-gray-900 transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-md flex flex-col pt-24 px-8 lg:hidden h-screen overflow-y-auto"
          >
            <nav className="flex flex-col gap-6 text-[22px] font-semibold text-gray-800">
              <Link href="#" onClick={toggleMenu} className="hover:text-[#6854FC] transition-colors">Home</Link>
              <Link href="#" onClick={toggleMenu} className="hover:text-[#6854FC] transition-colors">About Us</Link>
              <Link href="#" onClick={toggleMenu} className="hover:text-[#6854FC] transition-colors">Services</Link>
              <Link href="#" onClick={toggleMenu} className="hover:text-[#6854FC] transition-colors">Doctors</Link>
              <Link href="#" onClick={toggleMenu} className="hover:text-[#6854FC] transition-colors">Patient Stories</Link>
              <Link href="#" onClick={toggleMenu} className="hover:text-[#6854FC] transition-colors">Blog</Link>
              <Link href="#" onClick={toggleMenu} className="hover:text-[#6854FC] transition-colors">Contact</Link>
            </nav>
            <button className="mt-8 px-6 py-4 rounded-full bg-[#6854FC] text-white font-medium text-center shadow-[0_4px_14px_rgba(104,84,252,0.3)]" onClick={toggleMenu}>
              Find a Doctor
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
