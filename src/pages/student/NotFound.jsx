import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/student/Footer";
import { AlertTriangle, Home, RefreshCcw } from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#F5F5F7] min-h-screen flex flex-col">
      <div className="flex-grow relative flex flex-col justify-center items-center px-8 py-20 text-center">

        {/* Atmosphere: Perspective Grid */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(#1D1616 1px, transparent 1px), linear-gradient(90deg, #1D1616 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            transform: 'perspective(1000px) rotateX(45deg) scale(2)',
            transformOrigin: 'top'
          }}>
        </div>

        <div className="z-10 max-w-2xl w-full">

          {/* Error Code Cluster */}
          <div className="relative mb-8 inline-block">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1 bg-[#D84040] text-white text-[8px] font-black uppercase tracking-widest animate-pulse">
              <AlertTriangle className="w-3 h-3" /> CRITICAL_EXCEPTION_0X404
            </div>
            <h1 className="text-[120px] md:text-[200px] font-black italic text-[#1D1616] leading-none tracking-tighter select-none opacity-90 drop-shadow-[15px_15px_0_#D84040]">
              404
            </h1>
            <div className="absolute -bottom-4 right-0 text-[10px] font-black uppercase text-[#1D1616]/20 tracking-[0.5em]">
              SEGMENT_NOT_LOCATED
            </div>
          </div>

          {/* Diagnostic Feed */}
          <div className="bg-white border-4 border-[#1D1616] p-8 md:p-10 shadow-[12px_12px_0_0_rgba(29,22,22,0.05)] text-left mb-12">
            <div className="flex items-center gap-3 mb-6 border-b-2 border-[#1D1616] pb-4">
              <div className="w-2 h-2 bg-[#D84040]"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#1D1616]">DIAGNOSTIC_LOG // ADDR_RESOLUTION_FAIL</span>
            </div>

            <div className="space-y-4 font-bold text-gray-500 uppercase text-[10px] md:text-xs leading-loose">
              <p className="flex gap-4">
                <span className="text-[#D84040] shrink-0">[ERROR]:</span>
                <span>The requested data segment does not exist within the primary HECADEMY repositories.</span>
              </p>
              <p className="flex gap-4">
                <span className="text-[#D84040] shrink-0">[STATUS]:</span>
                <span>Uplink failed. Pointer redirected to null-space.</span>
              </p>
              <p className="flex gap-4">
                <span className="text-[#D84040] shrink-0">[ACTION]:</span>
                <span>Establish new path protocol or return to mission control immediately.</span>
              </p>
            </div>
          </div>

          {/* Recovery Buttons */}
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <button
              onClick={() => navigate("/")}
              className="flex items-center justify-center gap-4 px-10 py-5 bg-[#1D1616] text-white font-black uppercase tracking-[0.3em] text-xs transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#D84040] active:translate-y-0"
            >
              <Home className="w-4 h-4" /> RETURN_TO_BASE
            </button>
            <button
              onClick={() => window.location.reload()}
              className="flex items-center justify-center gap-4 px-10 py-5 bg-white border-4 border-[#1D1616] text-[#1D1616] font-black uppercase tracking-[0.3em] text-xs transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#D84040] active:translate-y-0"
            >
              <RefreshCcw className="w-4 h-4" /> RETRY_SYNC
            </button>
          </div>

        </div>

        {/* Industrial Decal */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[80%] flex items-center gap-4 opacity-5 pointer-events-none">
          <div className="h-px flex-grow bg-[#1D1616]"></div>
          <span className="text-[8px] font-black uppercase tracking-[1em]">HECADEMY_CORE_SHIELD_ACTIVE</span>
          <div className="h-px flex-grow bg-[#1D1616]"></div>
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
