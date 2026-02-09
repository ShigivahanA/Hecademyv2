import React from 'react';
import { assets, dummyTestimonial } from '../../assets/assets';

const TestimonialsSection = () => {
  return (
    <div className="py-20 md:py-32 w-full px-4 md:px-16 lg:px-24 flex flex-col items-stretch" style={{ backgroundColor: '#1D1616' }}>

      {/* Header Module */}
      <div className="max-w-4xl mb-16 md:mb-24 flex flex-col items-start">
        <div className="inline-block px-3 py-1 border border-white/20 mb-6">
          <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em]" style={{ color: '#D84040' }}>
            SYNAPTIC_FEEDBACK // INTEL_LOGS
          </span>
        </div>
        <h2 className="text-3xl md:text-6xl font-black uppercase italic leading-none mb-6" style={{ color: '#EEEEEE' }}>
          User <br />
          <span className="relative">
            Manifestos
            <div className="absolute -inset-x-2 bottom-2 md:bottom-4 h-2 md:h-4 bg-[#8E1616] -z-10 -rotate-1 shadow-[4px_4px_0_0_#1D1616]"></div>
          </span>
        </h2>
        <p className="text-sm md:text-lg font-bold uppercase tracking-tight max-w-2xl opacity-60 leading-tight text-left" style={{ color: '#EEEEEE' }}>
          Real-time reports from the cognitive frontlines. <br /> Verified transformations across the network.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {dummyTestimonial.map((testimonial, index) => (
          <div
            key={index}
            className="group relative flex flex-col text-left transition-all duration-300 border-[2.5px] hover:-translate-y-1 active:translate-y-0"
            style={{
              backgroundColor: 'rgba(238, 238, 238, 0.02)',
              borderColor: '#EEEEEE',
              boxShadow: '4px 4px 0 0 #D84040'
            }}
          >
            {/* Header Metadata */}
            <div className="flex items-center gap-4 px-6 py-5 border-b-[2.5px]" style={{ borderColor: '#EEEEEE', backgroundColor: 'rgba(238, 238, 238, 0.05)' }}>
              <div className="relative">
                <img className="h-14 w-14 border-2 grayscale group-hover:grayscale-0 transition-all duration-500" src={testimonial.image} alt={testimonial.name} style={{ borderColor: '#D84040' }} />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#D84040] shadow-[1px_1px_0_0_#1D1616]"></div>
              </div>
              <div>
                <h1 className="text-sm md:text-base font-black uppercase italic leading-tight" style={{ color: '#EEEEEE' }}>{testimonial.name}</h1>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-40" style={{ color: '#EEEEEE' }}>{testimonial.role}</p>
              </div>
            </div>

            {/* Content Module */}
            <div className="p-6 md:p-8 flex flex-col flex-grow">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <img
                    className="h-3.5"
                    key={i}
                    src={i < Math.floor(testimonial.rating) ? assets.star : assets.star_blank}
                    alt="star"
                    style={{
                      filter: i < Math.floor(testimonial.rating)
                        ? 'drop-shadow(1px 1px 0px #1D1616) sepia(0.5) saturate(4) hue-rotate(-30deg)'
                        : 'grayscale(1) opacity(0.2)'
                    }}
                  />
                ))}
              </div>
              <p className="font-bold text-sm md:text-base leading-relaxed italic opacity-60" style={{ color: '#EEEEEE' }}>
                "{testimonial.feedback}"
              </p>
            </div>

            {/* Technical Detail */}
            <div className="absolute bottom-2 right-4 text-[8px] font-black uppercase tracking-[0.2em] opacity-20" style={{ color: '#EEEEEE' }}>
              LOG_ENTRY_{index + 1024}
            </div>
          </div>
        ))}
      </div>

      {/* Decorative Technical Line */}
      <div className="mt-20 flex items-center justify-center gap-8 opacity-10">
        <div className="h-px w-24 md:w-64 bg-white"></div>
        <div className="flex gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rotate-45 border border-white"></div>
          ))}
        </div>
        <div className="h-px w-24 md:w-64 bg-white"></div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
