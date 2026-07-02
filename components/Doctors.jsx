"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export default function Doctors() {
  const doctors = [
    { name: "Dr. James Wilson", role: "Cardiologist", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&h=600&fit=crop", bg: "bg-[#E2E6EE]" },
    { name: "Dr. Samir Rahman", role: "Orthopedic Surgeon", img: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=500&h=600&fit=crop", bg: "bg-[#E5DFEF]" },
    { name: "Dr. Michael Chen", role: "Neurologist", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&h=600&fit=crop", bg: "bg-[#DDE7F0]" },
    { name: "Dr. David Smith", role: "Pediatrician", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&h=600&fit=crop", bg: "bg-[#E2E3F1]" },
  ];

  return (
    <section className="relative w-full bg-white py-16 lg:py-24 min-h-screen flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 lg:mb-16 gap-6 sm:gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block bg-[#F4F1FF] text-[#635BFF] text-xs font-bold px-4 py-2 rounded-full mb-6 uppercase tracking-wider">
              Our Specialists
            </div>
            <h2 className="text-[32px] md:text-[44px] font-bold text-gray-900 leading-[1.1] tracking-tight">
              Meet Our Expert Doctors
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="pb-2 w-full md:w-auto"
          >
            <button className="w-full md:w-auto bg-[#6854FC] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#5743ea] hover:shadow-lg hover:shadow-[#6854FC]/30 transition-all active:scale-95">
              View All Doctors
            </button>
          </motion.div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
              className="relative w-full h-[380px] lg:h-[420px] flex items-center justify-center"
              style={{ containerType: 'inline-size' }}
            >
              <div 
                className={`relative group w-full h-full hover:!max-h-full rounded-[32px] overflow-hidden cursor-pointer ${doc.bg} transition-all duration-500 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-2`}
                style={{ maxHeight: 'min(100cqw, 100%)' }}
              >
                {/* Doctor Image - Using mix-blend to let background shine through white areas of stock photo */}
                <Image 
                  src={doc.img} 
                  alt={doc.name} 
                  fill 
                  className="object-cover object-top mix-blend-multiply group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                
                {/* Plus Button - fades in on hover */}
                <div className="absolute top-4 right-4 w-[42px] h-[42px] bg-[#6854FC] rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-md">
                  <PlusIcon />
                </div>

                {/* Doctor Info Glassmorphism Card - slides up on hover */}
                <div className="absolute bottom-6 inset-x-6">
                  <div className="bg-white/80 backdrop-blur-md border border-white/60 rounded-2xl p-4 flex flex-col items-center justify-center text-center opacity-0 translate-y-10 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                    <h4 className="text-[17px] font-bold text-gray-900 mb-0.5">{doc.name}</h4>
                    <p className="text-[13px] text-gray-600 font-medium">{doc.role}</p>
                  </div>
                </div>
                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
