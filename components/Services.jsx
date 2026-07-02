"use client";

import { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Services() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true, 
    align: 'start',
    slidesToScroll: 1
  });

  const services = [
    {
      title: "General Consultation",
      desc: "At HealPoint, we believe healthcare should be",
      img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=400&fit=crop",
    },
    {
      title: "Emergency Care",
      desc: "At HealPoint, we believe healthcare should be compassionate,",
      img: "https://images.unsplash.com/photo-1587559070757-f72a388edbba?w=600&h=400&fit=crop",
    },
    {
      title: "Pediatrics & Child Care",
      desc: "At HealPoint, we believe healthcare should be compassionate",
      img: "https://images.unsplash.com/photo-1631553127977-9c961e6878b2?w=600&h=400&fit=crop",
    },
    {
      title: "Cardiology",
      desc: "Advanced heart care and treatments.",
      img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop"
    },
    {
      title: "Neurology",
      desc: "Specialized care for neurological disorders.",
      img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&h=400&fit=crop"
    },
    {
      title: "Orthopedics",
      desc: "Expert bone and joint treatments.",
      img: "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=600&h=400&fit=crop"
    }
  ];

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section className="relative w-full py-16 lg:py-24 min-h-[100vh] flex flex-col justify-center px-4 sm:px-5">
      {/* Background Gradient */}
      <div className="w-full h-full bg-gradient-to-br from-blue-100/80 via-purple-100/80 to-fuchsia-100/80 rounded-[32px] sm:rounded-[40px] py-12 lg:py-8 flex items-center pt-16">
      
      <div className="max-w-7xl mx-auto bg-transparent px-4 sm:px-8 w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-block bg-[#EAE3FF] text-[#635BFF] text-xs font-semibold px-4 py-2 rounded-full mb-6 uppercase tracking-wider">
            Our Best Services
          </div>
          <h2 className="text-[32px] md:text-[44px] font-bold text-gray-900 leading-[1.1] tracking-tight">
            Comprehensive<br />Medical Services.
          </h2>
        </motion.div>
        
        {/* Navigation Arrows */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex items-center gap-3 mt-8 md:mt-0"
        >
          <button 
            onClick={scrollPrev}
            className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center transition-all text-gray-700 hover:bg-[#6854FC] hover:text-white hover:border-[#6854FC] hover:shadow-md hover:shadow-[#6854FC]/30 cursor-pointer active:scale-95"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button 
            onClick={scrollNext}
            className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center transition-all text-gray-700 hover:bg-[#6854FC] hover:text-white hover:border-[#6854FC] hover:shadow-md hover:shadow-[#6854FC]/30 cursor-pointer active:scale-95"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </motion.div>
      </div>

      {/* Embla Carousel Viewport */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        className="overflow-hidden w-full -mx-2 px-2" ref={emblaRef}
      >
        <div className="flex -ml-4 sm:-ml-6 pb-12 pt-4">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333333%] min-w-0 pl-4 sm:pl-6"
            >
              <div 
                className="group bg-white rounded-[32px] p-4 pb-8 transition-all duration-300 cursor-pointer h-full border-2 border-transparent shadow-[0_0_0_1px_rgba(0,0,0,0.05)_inset] hover:border-[#D3BFFF] hover:shadow-[0_10px_40px_-10px_rgba(211,191,255,0.4)]"
              >
                {/* Image */}
                <div className="relative w-full h-[200px] sm:h-[240px] rounded-[24px] overflow-hidden mb-6">
                  <Image 
                    src={service.img} 
                    alt={service.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                
                {/* Content */}
                <div className="px-2">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <div className="flex items-end justify-between gap-4">
                    <p className="text-[13px] sm:text-[14px] text-gray-500 leading-relaxed max-w-[85%] font-medium">
                      {service.desc}
                    </p>
                    
                    {/* Arrow Button */}
                    <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors border border-gray-300 text-gray-900 group-hover:border-[#D3BFFF] group-hover:text-[#6854FC] group-hover:bg-transparent">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                    </div>
                  </div>
                </div>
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
