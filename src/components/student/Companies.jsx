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
    <div className="py-32 relative overflow-hidden bg-[#1D1616]" style={{ borderTop: '4px solid #D84040' }}>

      {/* 3D Perspective Grid System */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(#EEEEEE 1px, transparent 1px), linear-gradient(90deg, #EEEEEE 1px, transparent 1px)",
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(60deg) translateY(-100px) scale(2)',
            transformOrigin: 'top'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1D1616] via-transparent to-[#1D1616]"></div>
      </div>

      {/* Pulsing Digital Heartbeat Scanline */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10 overflow-hidden">
        <div className="w-full h-[2px] bg-[#D84040] shadow-[0_0_20px_#D84040] animate-[heartbeat_3s_infinite] opacity-50"></div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-6">

        {/* Floating Technical HUD Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 md:mb-24 border-l-4 border-r-4 px-4 md:px-8 py-6 bg-white/5 backdrop-blur-md" style={{ borderColor: '#EEEEEE' }}>
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 animate-ping" style={{ backgroundColor: '#D84040' }}></div>
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.5em]" style={{ color: '#D84040' }}>ARCHIVE_LINK_STABLE</span>
            </div>
            <h2 className="text-3xl md:text-6xl font-black uppercase italic tracking-tighter leading-none" style={{ color: '#EEEEEE' }}>
              STRATEGIC <span style={{ color: '#D84040' }}>ALLIES</span>
            </h2>
          </div>

          <div className="mt-6 md:mt-0 text-center md:text-right">
            <div className="text-[9px] font-black uppercase tracking-[0.3em] opacity-40 mb-2" style={{ color: '#EEEEEE' }}>AUTH_TOKEN: 0x8E1616_D84040</div>
            <div className="flex gap-1 justify-center md:justify-end">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-1 h-3 transition-colors" style={{ backgroundColor: 'rgba(238, 238, 238, 0.2)' }}></div>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Static Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border border-white/10" style={{ backgroundColor: 'rgba(238, 238, 238, 0.02)' }}>
          {companyList.map((company, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 md:p-10 border border-white/5"
            >
              <img
                src={company.img}
                alt={company.alt}
                className="w-20 md:w-32 h-auto invert grayscale opacity-60 object-contain transition-all"
              />
            </div>
          ))}
        </div>

        {/* Bottom Status Bar */}
        <div className="mt-12 md:mt-16 flex flex-col md:flex-row items-center gap-6 justify-between opacity-30 px-2 overflow-hidden w-full">
          <div className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] flex flex-wrap justify-center items-center gap-4" style={{ color: '#EEEEEE' }}>
            <span className="animate-pulse whitespace-nowrap" style={{ color: '#D84040' }}>● LIVE_FEED</span>
            <div className="w-16 md:w-32 h-px bg-white/20"></div>
            <span className="whitespace-nowrap">LOC: GLOBAL_OPS</span>
          </div>

          <div className="flex gap-2 md:gap-4 flex-wrap justify-center">
            <div className="px-2 md:px-3 py-1 border text-[7px] md:text-[8px] font-black uppercase tracking-[1px] md:tracking-[2px]" style={{ borderColor: '#EEEEEE', color: '#EEEEEE' }}>SECURE_SYC_V.4</div>
            <div className="px-2 md:px-3 py-1 border text-[7px] md:text-[8px] font-black uppercase tracking-[1px] md:tracking-[2px]" style={{ borderColor: '#D84040', color: '#D84040' }}>D84040_PROTOCOL</div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes heartbeat {
          0% { transform: translateY(-100vh); opacity: 0; }
          10% { opacity: 1; }
          40% { transform: translateY(100vh); opacity: 0; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}} />
    </div>
  );
};

export default Companies;
