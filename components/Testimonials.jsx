"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

const QuoteIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="#8E8593" opacity="0.4" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 11L8 15H11V19H5V15L7 11H5V7H11V11H10ZM20 11L18 15H21V19H15V15L17 11H15V7H21V11H20Z" />
  </svg>
);

const PlayIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 5V19L19 12L8 5Z" />
  </svg>
);

export default function Testimonials() {
  const testimonials = [
    {
      type: 'text',
      name: 'Faisal Ahmed',
      role: 'Business Owner',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      text: 'The doctors were incredibly attentive, and the level of care I received during my surgery was absolutely outstanding and reassuring throughout.',
    },
    {
      type: 'text',
      name: 'Shamima Banu',
      role: 'School Teacher',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      text: 'The doctors were incredibly attentive, and the level of care I received during my surgery was absolutely outstanding and reassuring throughout.',
    },
    {
      type: 'image',
      name: 'Rashedul Karim',
      role: 'Software Engineer',
      img: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=800&h=600&fit=crop',
      text: 'The doctors were incredibly attentive, and the level of care I received during my surgery was absolutely outstanding. Their constant support, professional approach, and reassuring presence made a difficult time much easier',
    },
    {
      type: 'video',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=600&fit=crop',
    },
    {
      type: 'text',
      name: 'Tariq Hasan',
      role: 'Freelance Designer',
      img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop',
      text: 'The doctors were incredibly attentive, and the level of care I received during my surgery was absolutely outstanding and reassuring throughout.',
    },
    {
      type: 'text',
      name: 'Md. Mahfuzur Rahman',
      role: 'Civil Engineer',
      img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&h=150&fit=crop',
      text: 'The doctors were incredibly attentive, and the level of care I received during my surgery was absolutely outstanding and reassuring throughout.',
    },
  ];

  return (
    <section className="w-full py-16 lg:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full flex flex-col items-center">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center text-center mb-12 lg:mb-16"
        >
          <div className="inline-block bg-[#F4F1FF] text-[#6854FC] text-[11px] font-bold px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
            TESTIMONIAL
          </div>
          <h2 className="text-[32px] md:text-[48px] font-bold text-gray-900 leading-tight tracking-tight">
            What Our Patients Say?
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
          
          {/* Card 1: Text */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="col-span-1 bg-white border border-gray-100/50 rounded-[32px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="mb-6"><QuoteIcon /></div>
              <div className="flex items-center gap-4 mb-6">
                <Image src={testimonials[0].img} alt={testimonials[0].name} width={48} height={48} className="rounded-full object-cover w-12 h-12" />
                <div>
                  <h4 className="font-bold text-gray-900 text-[15px]">{testimonials[0].name}</h4>
                  <p className="text-gray-500 text-[13px] font-medium">{testimonials[0].role}</p>
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-[14px] leading-relaxed font-medium">
              {testimonials[0].text}
            </p>
          </motion.div>

          {/* Card 2: Text */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="col-span-1 bg-white border border-gray-100/50 rounded-[32px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="mb-6"><QuoteIcon /></div>
              <div className="flex items-center gap-4 mb-6">
                <Image src={testimonials[1].img} alt={testimonials[1].name} width={48} height={48} className="rounded-full object-cover w-12 h-12" />
                <div>
                  <h4 className="font-bold text-gray-900 text-[15px]">{testimonials[1].name}</h4>
                  <p className="text-gray-500 text-[13px] font-medium">{testimonials[1].role}</p>
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-[14px] leading-relaxed font-medium">
              {testimonials[1].text}
            </p>
          </motion.div>

          {/* Card 3: Image (col-span-2) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="col-span-1 md:col-span-2 relative rounded-[32px] overflow-hidden min-h-[300px] flex flex-col justify-end p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
          >
            <Image src={testimonials[2].img} alt={testimonials[2].name} fill className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
            <div className="relative z-10">
              <p className="text-white/95 text-[15px] leading-relaxed mb-6 font-medium">
                {testimonials[2].text}
              </p>
              <div>
                <h4 className="font-bold text-white text-[15px]">{testimonials[2].name}</h4>
                <p className="text-white/70 text-[13px] font-medium">{testimonials[2].role}</p>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Video (col-span-2) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="col-span-1 md:col-span-2 relative rounded-[32px] overflow-hidden min-h-[300px] flex items-center justify-center cursor-pointer group shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
          >
            <Image src={testimonials[3].img} alt="Video Thumbnail" fill className="object-cover object-center transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500"></div>
            <div className="relative z-10 w-[72px] h-[72px] rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white border border-white/40 group-hover:bg-white/40 transition-colors duration-500 group-hover:scale-110">
              <div className="ml-1">
                <PlayIcon />
              </div>
            </div>
          </motion.div>

          {/* Card 5: Text */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="col-span-1 bg-white border border-gray-100/50 rounded-[32px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="mb-6"><QuoteIcon /></div>
              <div className="flex items-center gap-4 mb-6">
                <Image src={testimonials[4].img} alt={testimonials[4].name} width={48} height={48} className="rounded-full object-cover w-12 h-12" />
                <div>
                  <h4 className="font-bold text-gray-900 text-[15px]">{testimonials[4].name}</h4>
                  <p className="text-gray-500 text-[13px] font-medium">{testimonials[4].role}</p>
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-[14px] leading-relaxed font-medium">
              {testimonials[4].text}
            </p>
          </motion.div>

          {/* Card 6: Text */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="col-span-1 bg-white border border-gray-100/50 rounded-[32px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="mb-6"><QuoteIcon /></div>
              <div className="flex items-center gap-4 mb-6">
                <Image src={testimonials[5].img} alt={testimonials[5].name} width={48} height={48} className="rounded-full object-cover w-12 h-12" />
                <div>
                  <h4 className="font-bold text-gray-900 text-[15px]">{testimonials[5].name}</h4>
                  <p className="text-gray-500 text-[13px] font-medium">{testimonials[5].role}</p>
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-[14px] leading-relaxed font-medium">
              {testimonials[5].text}
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
