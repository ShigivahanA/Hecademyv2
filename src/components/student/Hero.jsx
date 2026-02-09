import React from 'react';
import { assets } from '../../assets/assets';
import SearchBar from '../../components/student/SearchBar';

const Hero = () => {
  return (
    <div
      className="relative w-full h-[calc(100vh-72px)] min-h-[500px] md:min-h-[600px] flex flex-col items-stretch overflow-hidden"
      style={{ backgroundColor: '#1D1616' }} // brand-black
    >
      {/* Structural Grid Overlay - Precision Guide */}
      <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 pointer-events-none opacity-[0.05]">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="border-r h-full last:border-r-0" style={{ borderRightColor: '#EEEEEE' }}></div>
        ))}
      </div>

      {/* Main Content: Viewport-Locked Layout */}
      <div className="relative z-10 flex-grow flex flex-col items-center justify-center px-4 md:px-8 lg:px-16 py-4 max-w-[1440px] mx-auto w-full">

        {/* Header Metadata - Minimal Margins */}
        <div className="flex items-center justify-center gap-4 mb-3 md:mb-5 mt-[-2rem] md:mt-[-4rem]">
          <span className="text-[11px] md:text-[12px] font-black uppercase tracking-[0.3em] border-b" style={{ color: '#EEEEEE', opacity: 0.5, borderBottomColor: '#D84040' }}>
            ARCHIVE_V.24
          </span>
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full border" style={{ borderColor: '#EEEEEE', backgroundColor: '#D84040' }}></div>
            <div className="w-2 h-2 rounded-full border" style={{ borderColor: '#EEEEEE', backgroundColor: '#8E1616' }}></div>
            <div className="w-2 h-2 rounded-full border" style={{ borderColor: '#EEEEEE', backgroundColor: '#EEEEEE' }}></div>
          </div>
        </div>

        {/* Headline - Restored Mobile Impact */}
        <div className="w-full text-center mb-5 md:mb-8">
          <h1 className="text-[clamp(2.4rem,9vw,5.5rem)] font-black leading-[0.9] uppercase italic tracking-tighter" style={{ color: '#EEEEEE' }}>
            Architect <br />
            <span className="relative inline-block">
              Your Mind
              <div className="absolute -inset-x-3 md:-inset-x-4 top-1/2 -translate-y-1/2 h-[80%] -z-10 -rotate-1 shadow-[4px_4px_0_0_#EEEEEE]" style={{ backgroundColor: '#8E1616' }}></div>
            </span>
          </h1>
        </div>

        {/* Description Zone - Better Mobile Readability */}
        <div className="max-w-2xl w-full text-center flex flex-col items-center space-y-5 md:space-y-8">
          <div className="relative p-5 md:p-8 border-[2.5px] backdrop-blur-sm self-stretch md:self-auto shadow-[4px_4px_0_0_#EEEEEE]" style={{ backgroundColor: 'rgba(29, 22, 22, 0.6)', borderColor: '#EEEEEE' }}>
            <p className="text-[15px] md:text-xl font-bold leading-tight uppercase tracking-tight italic" style={{ color: '#EEEEEE' }}>
              Curated archives tailored to <span className="underline decoration-2 underline-offset-4 font-black" style={{ color: '#D84040' }}>Your Synaptic Load.</span> <br /> Master skills at the pace of modern intelligence.
            </p>
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2" style={{ borderColor: '#EEEEEE' }}></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2" style={{ borderColor: '#EEEEEE' }}></div>
          </div>

          <div className="w-full max-w-xl px-2">
            <SearchBar />
          </div>
        </div>

        {/* Technical Bottom Bar */}
        <div className="absolute bottom-4 left-4 right-4 md:left-12 md:right-12 flex justify-between items-end border-t pt-2" style={{ borderTopColor: 'rgba(238, 238, 238, 0.1)' }}>
          <div className="flex flex-col">
            <span className="text-[8px] font-black uppercase tracking-widest leading-none mb-1" style={{ color: '#EEEEEE', opacity: 0.3 }}>Status_Report</span>
            <span className="text-[10px] font-black uppercase animate-pulse" style={{ color: '#D84040' }}>Online // Ready</span>
          </div>
          <div className="text-[8px] font-black uppercase tracking-[0.2em] hidden sm:block" style={{ color: '#EEEEEE', opacity: 0.3 }}>
            Hecademy_Core_Module // 2026
          </div>
        </div>

      </div>

      {/* Sketch Asset: Subtly Trimmed Overlay */}
      <img
        src={assets.sketch}
        alt=""
        className="absolute bottom-8 right-8 w-16 md:w-32 opacity-10 pointer-events-none -rotate-12"
      />
    </div>
  );
};

export default Hero;
