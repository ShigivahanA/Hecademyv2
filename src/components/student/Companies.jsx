import React from 'react';
import { assets } from '../../assets/assets';

const Companies = () => {
  const companyList = [
    { img: assets.tcs, alt: "TCS", id: "01" },
    { img: assets.Capgemini, alt: "Capgemini", id: "02" },
    { img: assets.accenture_logo, alt: "Accenture", id: "03" },
    { img: assets.microsoft_logo, alt: "Microsoft", id: "04" },
    { img: assets.walmart_logo, alt: "Walmart", id: "05" },
    { img: assets.amazon, alt: "Amazon", id: "06" }
  ];

  return (
    <div className="py-24 md:py-32 relative overflow-hidden bg-[#B0E0E6] border-y-[3px] border-[#4B87F8]/5">

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.05]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(#4B87F8 1px, transparent 1px), linear-gradient(90deg, #4B87F8 1px, transparent 1px)",
            backgroundSize: '60px 60px',
            transform: 'perspective(500px) rotateX(45deg) translateY(-50px) scale(1.5)',
            transformOrigin: 'top'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/20"></div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 border-b-2 border-[#4B87F8]/10 pb-10">
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#4B87F8] animate-pulse"></div>
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-[#4B87F8]">Industry Partners</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter leading-none text-[#4B87F8]">
              TRUSTED <span className="text-[#FFD700]">BY</span>
            </h2>
          </div>

          <div className="mt-8 md:mt-0 text-center md:text-right flex flex-col items-center md:items-end gap-3">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#4B87F8]/30">Leading Companies Worldwide // 2026</span>
            <div className="flex gap-1.5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-1.5 h-4 bg-[#4B87F8]" style={{ opacity: 0.2 + (i * 0.1) }}></div>
              ))}
            </div>
          </div>
        </div>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-[#4B87F8]/10 border-2 border-[#4B87F8]/5 rounded-3xl overflow-hidden shadow-sm">
          {companyList.map((company, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-8 md:p-12 bg-white hover:bg-[#B0E0E6] transition-colors group"
            >
              <img
                src={company.img}
                alt={company.alt}
                className="w-24 md:w-32 h-auto grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 transition-transform group-hover:scale-110 object-contain"
              />
            </div>
          ))}
        </div>

        {/* Status Line */}
        <div className="mt-12 md:mt-16 flex flex-col md:flex-row items-center justify-between gap-6 opacity-60">
          <div className="flex items-center gap-6">
            <span className="text-[9px] font-black uppercase tracking-widest text-[#4B87F8]">Recognized Worldwide</span>
            <div className="w-16 md:w-32 h-[2px] bg-[#4B87F8]/20"></div>
            <span className="text-[9px] font-black uppercase tracking-widest text-[#4B87F8]">Hecademy Network</span>
          </div>
          <div className="flex gap-4">
            <div className="px-3 py-1 bg-white border border-[#4B87F8]/10 text-[8px] font-black uppercase tracking-widest text-[#4B87F8]">Node v.2.6</div>
            <div className="px-3 py-1 bg-[#FFD700]/10 border border-[#FFD700]/20 text-[8px] font-black uppercase tracking-widest text-[#4B87F8]">Verified</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Companies;
