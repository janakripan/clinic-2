"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-100 pt-16 lg:pt-24 pb-8 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 lg:mb-16">
          
          {/* Column 1: Brand & About */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col gap-5 sm:gap-6"
          >
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#6854FC] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl leading-none">C</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Clinic<span className="text-[#6854FC]">.</span>
              </span>
            </Link>
            <p className="text-gray-600 text-[14px] leading-relaxed">
              Providing exceptional healthcare services with a team of experienced professionals. Your health and well-being are our top priority.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-[#F4F1FF] text-[#6854FC] flex items-center justify-center hover:bg-[#6854FC] hover:text-white transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#F4F1FF] text-[#6854FC] flex items-center justify-center hover:bg-[#6854FC] hover:text-white transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#F4F1FF] text-[#6854FC] flex items-center justify-center hover:bg-[#6854FC] hover:text-white transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="flex flex-col gap-5 sm:gap-6"
          >
            <h4 className="text-[17px] font-semibold text-gray-900">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              <li><Link href="/" className="text-gray-600 text-[14px] hover:text-[#6854FC] transition-colors">Home</Link></li>
              <li><Link href="#" className="text-gray-600 text-[14px] hover:text-[#6854FC] transition-colors">About Us</Link></li>
              <li><Link href="#" className="text-gray-600 text-[14px] hover:text-[#6854FC] transition-colors">Services</Link></li>
              <li><Link href="#" className="text-gray-600 text-[14px] hover:text-[#6854FC] transition-colors">Doctors</Link></li>
              <li><Link href="#" className="text-gray-600 text-[14px] hover:text-[#6854FC] transition-colors">Contact</Link></li>
            </ul>
          </motion.div>

          {/* Column 3: Services */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col gap-5 sm:gap-6"
          >
            <h4 className="text-[17px] font-semibold text-gray-900">Our Services</h4>
            <ul className="flex flex-col gap-3">
              <li><Link href="#" className="text-gray-600 text-[14px] hover:text-[#6854FC] transition-colors">Cardiology</Link></li>
              <li><Link href="#" className="text-gray-600 text-[14px] hover:text-[#6854FC] transition-colors">Neurology</Link></li>
              <li><Link href="#" className="text-gray-600 text-[14px] hover:text-[#6854FC] transition-colors">Orthopedics</Link></li>
              <li><Link href="#" className="text-gray-600 text-[14px] hover:text-[#6854FC] transition-colors">Pediatrics</Link></li>
              <li><Link href="#" className="text-gray-600 text-[14px] hover:text-[#6854FC] transition-colors">Dental Care</Link></li>
            </ul>
          </motion.div>

          {/* Column 4: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col gap-5 sm:gap-6"
          >
            <h4 className="text-[17px] font-semibold text-gray-900">Contact Info</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-gray-600 text-[14px]">
                <svg className="mt-0.5 min-w-[18px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6854FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                <span>123 Medical Center Blvd, Suite 100, New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600 text-[14px]">
                <svg className="min-w-[18px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6854FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600 text-[14px]">
                <svg className="min-w-[18px]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6854FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                <span>contact@clinic.com</span>
              </li>
            </ul>
          </motion.div>

        </div>

        {/* Divider */}
        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full h-px bg-gray-100 mb-6 lg:mb-8 origin-left"
        ></motion.div>

        {/* Bottom Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 pb-2"
        >
          <p className="text-gray-500 text-[13px] text-center md:text-left">
            &copy; {new Date().getFullYear()} Clinic. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-gray-500 text-[13px] hover:text-[#6854FC] transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-gray-500 text-[13px] hover:text-[#6854FC] transition-colors">Terms of Service</Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
