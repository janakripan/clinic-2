"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

export default function Contact() {
  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      serviceType: '',
      dateTime: '',
      message: ''
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required('First Name is required'),
      lastName: Yup.string().required('Last Name is required'),
      email: Yup.string().email('Invalid email address').required('Email is required'),
      phone: Yup.string().required('Phone number is required'),
      serviceType: Yup.string().required('Please select a service'),
      dateTime: Yup.string().required('Date and time are required'),
      message: Yup.string().required('Message is required')
    }),
    onSubmit: (values, { resetForm }) => {
      console.log('Form Submitted:', values);
      alert('Thank you! Your appointment request has been submitted.');
      resetForm();
    },
  });

  return (
    <section className="relative w-full py-16 lg:py-24 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E5F0FF] via-[#F3EDFF] to-[#F1F9E8]"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Text & Image */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col text-center lg:text-left items-center lg:items-start"
          >
            <h2 className="text-[36px] sm:text-[44px] md:text-[52px] font-bold text-gray-900 leading-[1.15] tracking-tight mb-4 sm:mb-6">
              Book Your<br />Appointment Today!
            </h2>
            <p className="text-gray-600 text-[14px] sm:text-[15px] leading-relaxed font-medium max-w-[420px] mb-8 lg:mb-12">
              Our team is here to help you. we care about your health and we'll get back you within 24 hours.
            </p>
            
            <div className="relative w-full max-w-[500px] lg:max-w-none aspect-[4/3] rounded-[32px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <Image 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=600&fit=crop" 
                alt="Doctor Consultation" 
                fill 
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full pt-2"
          >
            <form className="w-full flex flex-col gap-6" onSubmit={formik.handleSubmit}>
              
              {/* Row 1: Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2 relative">
                  <label className="text-[13px] font-semibold text-gray-800 ml-1">First Name</label>
                  <input 
                    type="text" 
                    name="firstName"
                    placeholder="Enter your name" 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.firstName}
                    className={`w-full bg-white/90 backdrop-blur-sm px-6 py-4 rounded-full text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6854FC]/40 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.02)] ${formik.touched.firstName && formik.errors.firstName ? 'border border-red-400' : 'border border-transparent'}`}
                  />
                  {formik.touched.firstName && formik.errors.firstName ? (
                    <div className="text-red-500 text-[11px] absolute -bottom-5 left-2">{formik.errors.firstName}</div>
                  ) : null}
                </div>
                <div className="flex flex-col gap-2 relative">
                  <label className="text-[13px] font-semibold text-gray-800 ml-1">Last Name</label>
                  <input 
                    type="text" 
                    name="lastName"
                    placeholder="Enter your last name" 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.lastName}
                    className={`w-full bg-white/90 backdrop-blur-sm px-6 py-4 rounded-full text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6854FC]/40 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.02)] ${formik.touched.lastName && formik.errors.lastName ? 'border border-red-400' : 'border border-transparent'}`}
                  />
                  {formik.touched.lastName && formik.errors.lastName ? (
                    <div className="text-red-500 text-[11px] absolute -bottom-5 left-2">{formik.errors.lastName}</div>
                  ) : null}
                </div>
              </div>

              {/* Row 2: Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
                <div className="flex flex-col gap-2 relative">
                  <label className="text-[13px] font-semibold text-gray-800 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Enter Your mail" 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    className={`w-full bg-white/90 backdrop-blur-sm px-6 py-4 rounded-full text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6854FC]/40 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.02)] ${formik.touched.email && formik.errors.email ? 'border border-red-400' : 'border border-transparent'}`}
                  />
                  {formik.touched.email && formik.errors.email ? (
                    <div className="text-red-500 text-[11px] absolute -bottom-5 left-2">{formik.errors.email}</div>
                  ) : null}
                </div>
                <div className="flex flex-col gap-2 relative">
                  <label className="text-[13px] font-semibold text-gray-800 ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    placeholder="Enter number" 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.phone}
                    className={`w-full bg-white/90 backdrop-blur-sm px-6 py-4 rounded-full text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6854FC]/40 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.02)] ${formik.touched.phone && formik.errors.phone ? 'border border-red-400' : 'border border-transparent'}`}
                  />
                  {formik.touched.phone && formik.errors.phone ? (
                    <div className="text-red-500 text-[11px] absolute -bottom-5 left-2">{formik.errors.phone}</div>
                  ) : null}
                </div>
              </div>

              {/* Row 3: Service & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
                <div className="flex flex-col gap-2 relative">
                  <label className="text-[13px] font-semibold text-gray-800 ml-1">Service Type</label>
                  <div className="relative">
                    <select 
                      name="serviceType"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.serviceType}
                      className={`w-full bg-white/90 backdrop-blur-sm px-6 py-4 rounded-full text-[14px] ${formik.values.serviceType ? 'text-gray-900' : 'text-gray-400'} appearance-none focus:outline-none focus:ring-2 focus:ring-[#6854FC]/40 transition-all cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.02)] ${formik.touched.serviceType && formik.errors.serviceType ? 'border border-red-400' : 'border border-transparent'}`}
                    >
                      <option value="" disabled hidden>Choose Service</option>
                      <option value="cardiology">Cardiology</option>
                      <option value="neurology">Neurology</option>
                      <option value="orthopedics">Orthopedics</option>
                      <option value="pediatrics">Pediatrics</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                      <ChevronDownIcon />
                    </div>
                  </div>
                  {formik.touched.serviceType && formik.errors.serviceType ? (
                    <div className="text-red-500 text-[11px] absolute -bottom-5 left-2">{formik.errors.serviceType}</div>
                  ) : null}
                </div>
                <div className="flex flex-col gap-2 relative">
                  <label className="text-[13px] font-semibold text-gray-800 ml-1">Date & Time</label>
                  <input 
                    type="text" 
                    name="dateTime"
                    placeholder="mm/dd/yyyy" 
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.dateTime}
                    className={`w-full bg-white/90 backdrop-blur-sm px-6 py-4 rounded-full text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6854FC]/40 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.02)] ${formik.touched.dateTime && formik.errors.dateTime ? 'border border-red-400' : 'border border-transparent'}`}
                  />
                  {formik.touched.dateTime && formik.errors.dateTime ? (
                    <div className="text-red-500 text-[11px] absolute -bottom-5 left-2">{formik.errors.dateTime}</div>
                  ) : null}
                </div>
              </div>

              {/* Row 4: Message */}
              <div className="flex flex-col gap-2 mt-2 relative">
                <label className="text-[13px] font-semibold text-gray-800 ml-1">Message</label>
                <textarea 
                  name="message"
                  placeholder="Write your message" 
                  rows={4}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.message}
                  className={`w-full bg-white/90 backdrop-blur-sm px-6 py-5 rounded-[24px] text-[14px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6854FC]/40 transition-all resize-none shadow-[0_4px_20px_rgba(0,0,0,0.02)] ${formik.touched.message && formik.errors.message ? 'border border-red-400' : 'border border-transparent'}`}
                ></textarea>
                {formik.touched.message && formik.errors.message ? (
                  <div className="text-red-500 text-[11px] absolute -bottom-5 left-2">{formik.errors.message}</div>
                ) : null}
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full bg-[#6854FC] hover:bg-[#5743ea] text-white font-medium py-4 rounded-full transition-all mt-4 shadow-[0_4px_14px_rgba(104,84,252,0.3)] hover:shadow-[0_6px_20px_rgba(104,84,252,0.4)] active:scale-[0.98]"
              >
                Book Appointment
              </button>

            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
