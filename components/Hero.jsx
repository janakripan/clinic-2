"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative max-w-7xl mx-auto px-8 pt-12 pb-24 flex flex-col lg:flex-row items-center min-h-[85vh] gap-12 lg:gap-0">
      {/* Left Content */}
      <div className="w-full lg:w-[55%] z-10 flex flex-col items-center text-center lg:items-start lg:text-left mt-8 lg:mt-0">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[42px] md:text-[56px] lg:text-[72px] leading-[1.1] font-bold text-[#1A1A1A] tracking-tight"
        >
          Your wellness,<br />our top priority.
        </motion.h1>
        
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
           className="mt-8"
        >
          <button className="bg-[#6854FC] text-white px-8 py-3.5 rounded-full text-[15px] font-medium hover:bg-[#5743ea] transition-all shadow-md shadow-[#6854FC]/30 active:scale-95">
            Book Appointment
          </button>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
           className="mt-12 lg:mt-16 flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-[#C2B7FF] rounded-full flex items-center justify-center text-white shrink-0">
             {/* Phone Icon */}
             <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
               <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
             </svg>
          </div>
          <div className="text-left">
            <p className="text-sm text-gray-500 font-medium">Emergency call</p>
            <p className="text-xl font-medium text-gray-900">(303) 555-0105</p>
          </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
           className="mt-10 lg:mt-12 flex flex-wrap justify-center lg:justify-start gap-4"
        >
           {/* 4 small images */}
           {[
             "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop",
             "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=150&h=150&fit=crop",
             "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=150&h=150&fit=crop",
             "https://images.unsplash.com/photo-1584515933487-779824d29309?w=150&h=150&fit=crop"
           ].map((src, i) => (
             <div key={i} className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
               <Image src={src} alt="Consultation" width={80} height={80} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
             </div>
           ))}
        </motion.div>
      </div>

      {/* Right Content / Graphics */}
      <div className="w-full lg:w-[45%] relative mt-16 lg:mt-0 flex justify-center lg:justify-end min-h-[400px] sm:min-h-[500px] lg:min-h-[600px]">
         {/* Background gradient block */}
         <div className="absolute right-0 top-0 bottom-0 w-[90%] sm:w-[85%] bg-gradient-to-b from-[#8ab4f8]/20 via-[#d3c4ff]/30 to-[#fce8ff]/30 rounded-[32px] sm:rounded-[40px] -z-10"></div>
         
         <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="relative z-10 w-full h-[450px] sm:h-[550px] lg:h-[650px] lg:-mt-10 flex justify-center lg:justify-end px-4 sm:px-0"
         >
           <div className="relative w-full sm:w-[95%] h-full">
             <Image 
               src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop" 
               alt="Doctor" 
               fill
               className="object-cover object-top rounded-b-[32px] sm:rounded-b-[40px]"
               priority
             />
             <div className="absolute inset-0 rounded-[32px] sm:rounded-b-[40px] shadow-[inset_0_-20px_40px_rgba(255,255,255,0.8)] pointer-events-none"></div>
           </div>
         </motion.div>

         {/* Floating Card 1 */}
         <motion.div 
           initial={{ opacity: 0, x: -30 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
           className="absolute left-2 sm:left-[-5%] lg:left-[-15%] top-[60%] sm:top-[40%] bg-white/95 backdrop-blur-md rounded-[24px] p-5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-white/60 w-[220px] sm:w-[260px] z-20 hover:-translate-y-1 transition-transform"
         >
            <div className="flex justify-between items-start mb-5">
              <h3 className="font-semibold text-gray-900 text-[14px] sm:text-[15px] leading-tight">Latest Visited<br/>Doctor</h3>
              <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#6854FC] bg-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
              </div>
            </div>
            <div className="flex -space-x-3 mb-3">
              {[
                "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=64&h=64&fit=crop",
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop",
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop",
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop"
              ].map((src, i) => (
                <img key={i} src={src} className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-[2.5px] border-white relative object-cover" style={{ zIndex: 4-i }} alt="avatar"/>
              ))}
            </div>
            <p className="text-[10px] sm:text-[11px] text-gray-500 font-medium">More than 4k Doctor at your Service</p>
         </motion.div>

         {/* Floating Card 2 */}
         <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
           className="absolute right-2 sm:right-[5%] bottom-[10px] sm:bottom-[20px] bg-[#D3C4FF] rounded-[20px] p-3 sm:p-4 shadow-xl flex items-center gap-3 sm:gap-4 w-[200px] sm:w-[240px] z-20 hover:-translate-y-1 transition-transform"
         >
            <div className="flex -space-x-3">
              {[
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop",
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&fit=crop",
                "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=64&h=64&fit=crop"
              ].map((src, i) => (
                <img key={i} src={src} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-[#D3C4FF] relative object-cover" style={{ zIndex: 3-i }} alt="avatar"/>
              ))}
            </div>
            <div>
              <p className="font-bold text-gray-900 text-[18px] sm:text-[22px] leading-none mb-1">125k+</p>
              <p className="text-[10px] sm:text-[11px] text-gray-800 font-medium">Trusted User</p>
            </div>
         </motion.div>
      </div>
    </section>
  );
}
