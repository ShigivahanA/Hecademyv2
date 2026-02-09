import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motivationalLines } from "../../assets/assets";

const Loading = () => {
  const { path } = useParams();
  const navigate = useNavigate();
  const [line, setLine] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (motivationalLines.length > 0) {
      const randomIndex = Math.floor(Math.random() * motivationalLines.length);
      setLine(motivationalLines[randomIndex]);
    }

    const interval = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 1 : 100));
    }, 20);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (path) {
      const timer = setTimeout(() => {
        navigate(`/${path}`);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [path, navigate]);

  return (
    <div className="fixed inset-0 w-full h-screen flex flex-col items-center justify-center bg-[#F5F5F7] z-[9999]">

      {/* 3D Grid Backdrop (Subtle) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(#1D1616 1px, transparent 1px), linear-gradient(90deg, #1D1616 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          transform: 'perspective(1000px) rotateX(60deg) translateY(-100px)',
          transformOrigin: 'top'
        }}>
      </div>

      <div className="relative w-[90%] max-w-lg">

        {/* Main Diagnostic HUD */}
        <div className="bg-white border-4 border-[#1D1616] p-8 shadow-[12px_12px_0_0_#D84040] relative overflow-hidden">

          {/* Header Bar */}
          <div className="flex items-center justify-between mb-10 border-b-2 border-[#1D1616] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-[#D84040] animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#1D1616]">SYSTEM_INIT</span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#1D1616]/30">V.2.0.8 // BOOT_SEQ</span>
          </div>

          {/* Progress Section */}
          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <div className="flex flex-col">
                <span className="text-[8px] font-black uppercase tracking-widest text-[#D84040]">KERNEL_LOAD_PROFILE</span>
                <span className="text-3xl font-black italic text-[#1D1616]">{progress}%</span>
              </div>
              <div className="flex gap-1 mb-1">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className={`w-1.5 h-6 transition-colors duration-300 ${i < Math.floor(progress / 10) ? 'bg-[#D84040]' : 'bg-[#1D1616]/5'}`}></div>
                ))}
              </div>
            </div>

            {/* Industrial Progress Bar */}
            <div className="h-6 w-full bg-[#1D1616]/5 border-2 border-[#1D1616] relative overflow-hidden">
              <div
                className="h-full bg-[#1D1616] transition-all duration-100 ease-out"
                style={{ width: `${progress}%` }}
              >
                {/* Bar Stripes */}
                <div className="w-full h-full opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #EEEEEE 10px, #EEEEEE 20px)' }}></div>
              </div>
            </div>
          </div>

          {/* Status Message Feed */}
          <div className="mt-10 pt-8 border-t-2 border-dashed border-[#1D1616]/10">
            <div className="flex items-start gap-4">
              <span className="text-[10px] font-black text-[#D84040] shrink-0 mt-1">[MSG]:</span>
              <p className="text-[11px] font-bold text-gray-500 uppercase leading-relaxed tracking-tight italic">
                "{line || "Initializing laboratory environment and synchronizing data nodes..."}"
              </p>
            </div>
          </div>

          {/* Animated Scanline */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-[#D84040]/20 shadow-[0_0_15px_#D84040] animate-scan pointer-events-none"></div>

        </div>

        {/* HUD Bottom Decals */}
        <div className="flex justify-between items-center mt-6 px-2">
          <div className="flex gap-4 items-center opacity-30">
            <span className="text-[8px] font-black uppercase tracking-[0.5em] text-[#1D1616]">STATUS: NOMINAL</span>
            <div className="w-16 h-px bg-[#1D1616]"></div>
          </div>
          <div className="text-[8px] font-black uppercase tracking-[0.2em] text-[#1D1616]/40">
            0x8E1616 // SECURE_UPLINK
          </div>
        </div>

      </div>

      <style>
        {`
          @keyframes scan {
            0% { transform: translateY(-100px); }
            100% { transform: translateY(500px); }
          }
          .animate-scan {
            animation: scan 3s linear infinite;
          }
        `}
      </style>
    </div>
  );
};

export default Loading;
