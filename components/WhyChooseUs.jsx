"use client";

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const ChevronRight = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>;
const ChevronUp = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>;
const ArrowUpRight = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>;

const Mic = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line></svg>;
const Video = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>;
const PhoneDown = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{transform: "rotate(135deg)"}}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>;

export default function WhyChooseUs() {
  const [activeTab, setActiveTab] = useState(2);

  const features = [
    { title: "Comprehensive Care", content: "We offer a wide range of medical services to cover all your health needs in one place." },
    { title: "Advanced Technology", content: "Our facility is equipped with state-of-the-art medical technology for accurate diagnosis and treatment." },
    { title: "Online Consultation", content: "Get expert medical advice from the comfort of your home. Our online consultation service connects you with board certified doctors." },
    { title: "Plans That Fit You", content: "We offer flexible healthcare plans designed to fit your specific needs and budget." },
    { title: "24/7 Emergency Support", content: "Our emergency team is available around the clock to provide immediate medical assistance." },
    { title: "Free Consultation Call", content: "Schedule a free initial consultation call to discuss your health concerns and learn how we can help." }
  ];

  const servicesList = [
    { title: "Preventive Care Consultation", desc: "At HealPoint, we believe healthcare should be compassionate, accessible, and tailored to" },
    { title: "Follow Up Consultation", desc: "At HealPoint, we believe healthcare should be compassionate, accessible, and tailored to" },
    { title: "Emergency Consultation", desc: "At HealPoint, we believe healthcare should be compassionate, accessible, and tailored to" }
  ];

  return (
    <section className="relative w-full bg-white py-16 lg:py-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 lg:mb-16 gap-6 lg:gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl"
          >
            <div className="inline-block bg-[#F4F1FF] text-[#635BFF] text-xs font-bold px-4 py-2 rounded-full mb-6 uppercase tracking-wider">
              Why Choose Us
            </div>
            <h2 className="text-[32px] md:text-[44px] font-bold text-gray-900 leading-[1.1] tracking-tight">
              Caring Beyond Dentistry
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="max-w-md lg:pb-2"
          >
            <p className="text-[14px] sm:text-[15px] text-gray-600 font-medium leading-[1.6]">
              Every feature is built for comfort, every service designed around you. From advanced medical technology to compassionate, personalized care—here's why patients trust us.
            </p>
          </motion.div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Column - Accordion */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-4 sm:gap-6"
          >
            {features.map((feature, idx) => {
              const isActive = activeTab === idx;
              return (
                <div 
                  key={idx} 
                  onClick={() => setActiveTab(activeTab === idx ? null : idx)}
                  className={`rounded-[20px] transition-all duration-300 overflow-hidden cursor-pointer ${
                    isActive 
                      ? 'bg-[#F9F8FF]' 
                      : 'bg-white border border-gray-100 hover:border-gray-200 hover:shadow-sm'
                  }`}
                >
                  <div className="flex justify-between items-center py-5 sm:py-7 px-5 sm:px-6">
                    <h4 className="text-[16px] sm:text-[18px] font-bold text-gray-900">{feature.title}</h4>
                    <div className="text-gray-900 font-bold shrink-0 ml-4">
                      {isActive ? <ChevronUp /> : <ChevronRight />}
                    </div>
                  </div>
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-gray-600 text-[13px] sm:text-[14px] font-medium leading-relaxed sm:max-w-[90%]">
                          {feature.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </motion.div>

          {/* Right Column - Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full bg-[#F9F8FF] rounded-[32px] p-5 sm:p-6 lg:p-8 flex flex-col"
          >
            {/* Video Image Container */}
            <div className="relative w-full h-[260px] sm:h-[320px] lg:h-[380px] rounded-[24px] overflow-hidden mb-6 sm:mb-8 shadow-sm">
              <Image 
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&h=600&fit=crop" 
                alt="Doctor online consultation" 
                fill 
                className="object-cover"
              />
              {/* Patient PIP Overlay */}
              <div className="absolute top-4 left-4 w-[80px] h-[100px] sm:w-[100px] sm:h-[130px] rounded-[16px] overflow-hidden border-[3px] border-white shadow-xl">
                <Image 
                  src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&h=300&fit=crop" 
                  alt="Patient" 
                  fill 
                  className="object-cover"
                />
              </div>
              
              {/* Video Controls overlay */}
              <div className="absolute bottom-0 inset-x-0 h-24 sm:h-28 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-4 sm:pb-5 gap-3 sm:gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white cursor-pointer hover:bg-white/30 transition-colors">
                  <Mic />
                </div>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white cursor-pointer hover:bg-white/30 transition-colors">
                  <Video />
                </div>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-red-500 flex items-center justify-center text-white cursor-pointer hover:bg-red-600 transition-colors shadow-lg shadow-red-500/40">
                  <PhoneDown />
                </div>
              </div>
            </div>

            {/* Services List */}
            <div className="flex flex-col">
              {servicesList.map((svc, i) => (
                <div key={i} className={`flex items-start justify-between py-4 sm:py-5 ${i !== servicesList.length - 1 ? 'border-b border-gray-200/80' : ''}`}>
                  <div className="pr-4 sm:pr-8">
                    <h5 className="text-[15px] sm:text-[17px] font-bold text-gray-900 mb-1 sm:mb-2 tracking-tight">{svc.title}</h5>
                    <p className="text-[13px] sm:text-[14px] text-gray-500 font-medium leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-gray-300 flex-shrink-0 flex items-center justify-center text-gray-700 hover:bg-[#6854FC] hover:text-white hover:border-[#6854FC] hover:shadow-md hover:shadow-[#6854FC]/30 transition-all cursor-pointer mt-1">
                     <ArrowUpRight />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
