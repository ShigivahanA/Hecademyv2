import React from 'react';
import { assets, dummyTestimonial } from '../../assets/assets';
import { Quote, Sparkles, CheckCircle2 } from 'lucide-react';

const TestimonialsSection = () => {
  return (
    <div className="py-20 md:py-32 w-full px-6 md:px-16 lg:px-24 flex flex-col items-center bg-[#B0E0E6] relative overflow-hidden">

      {/* 🌀 Background Atmosphere */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] rotate-12 border-[100px] border-[#4B87F8]"></div>
      </div>

      {/* 🏛️ Header Module */}
      <div className="relative z-10 max-w-4xl mb-16 md:mb-24 flex flex-col items-center text-center">
        <div className="flex items-center gap-3 px-6 py-1.5 bg-white border-[3px] border-[#4B87F8] mb-8 shadow-[4px_4px_0_0_#FFD700] rounded-xl group hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-default">
          <Sparkles size={14} className="text-[#FFD700]" />
          <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-[#4B87F8]">
            Success Matrix
          </span>
        </div>

        <h2 className="text-4xl md:text-7xl font-black uppercase italic leading-[0.8] mb-8 text-[#4B87F8] tracking-tighter">
          Global <br />
          <span className="relative inline-block mt-2">
            Domination
            <div className="absolute -bottom-2 left-0 w-full h-3 bg-[#FFD700] -z-10 skew-x-[-20deg]"></div>
          </span>
        </h2>

        <p className="text-sm md:text-xl font-bold uppercase tracking-tight max-w-2xl text-[#4B87F8]/70 leading-relaxed italic px-4">
          Real stories from graduates dominating the tech industry.
        </p>
      </div>

      {/* 🧱 Testimonials Matrix */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 max-w-[1400px] w-full items-start">
        {dummyTestimonial.map((testimonial, index) => (
          <div
            key={index}
            className="group relative flex flex-col bg-white border-[3px] border-[#4B87F8] p-6 md:p-8 shadow-[12px_12px_0_0_#4B87F8] hover:shadow-[16px_16px_0_0_#FFD700] hover:-translate-x-1 hover:-translate-y-1 transition-all duration-500 rounded-[2rem] md:rounded-[2.5rem] min-h-[320px]"
          >
            {/* 🚩 Quote Mark */}
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-[#FFD700] border-[3px] border-[#4B87F8] rounded-xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-transform duration-500 shadow-md">
              <Quote size={20} className="text-[#4B87F8] fill-current" />
            </div>

            {/* 👤 User Card */}
            <div className="flex items-center gap-4 mb-6">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-[#FFD700] rounded-[1rem] translate-x-1 translate-y-1 -z-10"></div>
                <img
                  className="h-14 w-14 md:h-16 md:w-16 rounded-[1rem] border-[3px] border-[#4B87F8] object-cover transition-transform group-hover:scale-105 duration-500"
                  src={testimonial.image}
                  alt={testimonial.name}
                />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-black uppercase italic leading-none text-[#4B87F8] tracking-tighter mb-1.5 flex items-center gap-2">
                  {testimonial.name}
                  <CheckCircle2 size={14} className="text-[#4ADE80]" />
                </h3>
                <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/50 italic">
                   // {testimonial.role}
                </p>
              </div>
            </div>

            {/* 📝 Narrative Body */}
            <div className="flex-grow">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Sparkles
                    key={i}
                    size={12}
                    className={`${i < Math.floor(testimonial.rating) ? "text-[#FFD700] fill-[#FFD700]" : "text-[#4B87F8]/20"}`}
                  />
                ))}
              </div>

              <div className="relative">
                <p className="font-extrabold text-sm md:text-base leading-[1.5] italic text-[#4B87F8] tracking-tight">
                  "{testimonial.feedback}"
                </p>
              </div>
            </div>

            {/* 🛡️ Verification Footer */}
            <div className="mt-8 pt-6 border-t-[3px] border-[#4B87F8]/10 flex justify-between items-center group-hover:border-[#FFD700]/30 transition-colors">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#4B87F8]/40">VERIFIED_ORIGIN</span>
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FFD700]"></div>
                <div className="w-4 h-1.5 bg-[#4B87F8]/20 rounded-full"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 🏷️ Industrial Signature */}
      <div className="mt-20 md:mt-24 w-full flex items-center gap-8 opacity-20">
        <div className="h-[2px] flex-grow bg-[#4B87F8]"></div>
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-[#FFD700] rotate-45"></div>
          <span className="text-[10px] md:text-[12px] font-black uppercase tracking-[1em] text-[#4B87F8] whitespace-nowrap">FEEDBACK_LOOP</span>
          <div className="w-2.5 h-2.5 bg-[#FFD700] rotate-45"></div>
        </div>
        <div className="h-[2px] flex-grow bg-[#4B87F8]"></div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
