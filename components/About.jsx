"use client";

import { motion } from 'framer-motion';

export default function About() {
  // Doubled list for seamless infinite marquee loop
  const logos = [
    "ROST", "Dynacare", "cultures.", "AUTECH", "ATMOSPHERE", "aroma", "Alitalia", "ALEXANDER MQUEEN",
    "ROST", "Dynacare", "cultures.", "AUTECH", "ATMOSPHERE", "aroma", "Alitalia", "ALEXANDER MQUEEN"
  ];

  return (
    <section className="relative w-full bg-white py-16 lg:py-20 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto">
      {/* Logos Marquee */}
      <div 
        className="w-full overflow-hidden opacity-40 grayscale flex"
        style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
      >
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          className="flex gap-12 sm:gap-20 min-w-max px-4 sm:px-10 items-center"
        >
          {logos.map((logo, index) => (
            <div key={index} className="text-lg sm:text-xl font-bold tracking-widest uppercase font-sans">
              {logo}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Main Statement */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="mt-16 sm:mt-24 lg:mt-32 max-w-[52rem] mx-auto text-center px-6 lg:px-8"
      >
        <p className="text-[26px] sm:text-[32px] md:text-[38px] lg:text-[42px] leading-[1.5] font-medium text-gray-900 tracking-tight">
          Putting your health <span className="inline-block mx-1 transform hover:scale-110 transition-transform cursor-default filter drop-shadow-md">🫀</span> first—every step of the way. We combine expert medical care, compassionate service, and modern technology to ensure every <span className="inline-block mx-1 transform hover:scale-110 transition-transform cursor-default filter drop-shadow-md">🩻</span> patient receives personalized, <span className="inline-block mx-1 transform hover:scale-110 transition-transform cursor-default filter drop-shadow-md">🧠</span> reliable treatment for a healthier future.
        </p>
      </motion.div>
      </div>
    </section>
  );
}
