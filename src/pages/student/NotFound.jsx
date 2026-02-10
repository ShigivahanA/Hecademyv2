import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/student/Footer";
import { Home, Search, ArrowLeft, Cpu } from "lucide-react";
import { motion } from "framer-motion";

const NotFound = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#B0E0E6]/10 min-h-screen flex flex-col selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">
      <div className="flex-grow relative flex flex-col justify-center items-center px-8 py-20 text-center overflow-hidden">

        {/* Backdrop Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#4B87F8]/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#4B87F8]/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="z-10 max-w-2xl w-full">

          {/* Error Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-12"
          >
            <div className="inline-flex items-center gap-3 bg-white px-4 py-2 border-2 border-[#4B87F8]/10 rounded-2xl shadow-sm mb-8">
              <Cpu size={16} className="text-[#4B87F8] animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8] italic">Error Detected</span>
            </div>

            <h1 className="text-[120px] md:text-[180px] font-black italic text-[#1D1616] leading-none tracking-tighter drop-shadow-[20px_20px_0_#4B87F810]">
              404
            </h1>

            <p className="text-2xl md:text-4xl font-black uppercase italic text-[#4B87F8] mt-4 tracking-tighter">
              Page Not Found
            </p>
          </motion.div>

          {/* Simple Message Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white border-[6px] border-[#4B87F8]/10 p-10 md:p-12 rounded-[3.5rem] shadow-2xl shadow-[#4B87F8]/5 mb-16 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none rotate-12">
              <Search size={150} />
            </div>

            <div className="relative z-10 space-y-6">
              <div className="w-12 h-1 bg-[#FFD700] rounded-full mx-auto"></div>
              <p className="text-lg md:text-xl font-bold text-[#1D1616]/60 leading-relaxed uppercase italic">
                We couldn't find the page you're looking for. It might have been moved, or the link is incorrect.
              </p>
            </div>
          </motion.div>

          {/* Action Hub */}
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <button
              onClick={() => navigate("/")}
              className="group flex-1 flex items-center justify-center gap-4 px-10 py-6 bg-[#1D1616] text-white font-black uppercase tracking-[0.3em] text-xs rounded-2xl shadow-[10px_10px_0_0_#4B87F8] hover:shadow-none hover:bg-[#4B87F8] transition-all active:scale-95"
            >
              <Home className="w-4 h-4" /> Go Home
            </button>
            <button
              onClick={() => navigate(-1)}
              className="flex-1 flex items-center justify-center gap-4 px-10 py-6 bg-white border-4 border-[#4B87F8]/10 text-[#4B87F8] font-black uppercase tracking-[0.3em] text-xs rounded-2xl hover:bg-[#B0E0E6]/10 transition-all active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" /> Go Back
            </button>
          </div>

        </div>

        {/* Global Decorations */}
        <div className="absolute bottom-12 left-12 flex gap-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-1.5 h-10 bg-[#4B87F8]/10 rounded-full" style={{ opacity: 0.2 + (i * 0.2) }}></div>
          ))}
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
