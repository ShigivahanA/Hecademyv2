import React, { useContext } from 'react';
import { assets } from '../../assets/assets';
import { Link } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { ShieldCheck } from 'lucide-react';

const Navbar = ({ bgColor }) => {
  const { isEducator, userData, logout } = useContext(AppContext)

  return isEducator && userData && (
    <div className={`w-full h-20 md:h-24 sticky top-0 px-6 md:px-14 flex items-center justify-between border-b-[3px] border-[#4B87F8]/10 bg-white transition-all duration-500 z-[100] ${bgColor}`}>
      {/* Platform Logo */}
      <div className="flex items-center gap-5 group">
        <Link to="/" className="relative">
          <div className="absolute inset-[-6px] bg-[#4B87F8]/5 blur-lg rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
          <div className="relative bg-white p-2 md:p-2.5 border-[3px] border-[#4B87F8]/10 shadow-[6px_6px_0_0_#4B87F8] group-hover:shadow-none group-hover:translate-x-1 group-hover:translate-y-1 transition-all overflow-hidden rounded-xl">
            <img src={assets.logo} alt="Logo" className="w-24 md:w-32 transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#4B87F8]/5 to-transparent w-full h-[40%] animate-scan opacity-40 pointer-events-none"></div>
          </div>
        </Link>

        <div className="hidden sm:flex flex-col border-l-[3px] border-[#4B87F8]/5 pl-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#4B87F8] animate-pulse shadow-[0_0_10px_#4B87F8]"></div>
            <span className="text-[11px] font-black text-[#4B87F8] uppercase tracking-[0.4em] italic leading-none">Educator Panel</span>
          </div>
          <span className="text-[8px] font-bold text-[#4B87F8]/30 uppercase tracking-[0.3em] mt-2 ml-4">Verified Access</span>
        </div>
      </div>

      {/* System Profile */}
      <div className="flex items-center gap-6 md:gap-8">
        <div className="hidden lg:flex flex-col items-end">
          <div className="flex flex-col items-end mr-2">
            <span className="text-[9px] font-black text-[#4B87F8]/30 uppercase tracking-[0.2em] leading-none mb-1.5">Portal Active</span>
            <span className="text-[12px] font-black text-[#4B87F8] uppercase tracking-[0.1em]">{userData.name}</span>
          </div>
        </div>

        <div className="relative group/user flex items-center gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#B0E0E6]/20 border-[3px] border-[#4B87F8]/10 flex items-center justify-center text-[#4B87F8] shadow-[4px_4px_0_0_#B0E0E6]/30 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer">
            <ShieldCheck size={22} />
          </div>

          <div
            onClick={logout}
            className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#4B87F8] border-[3px] border-white shadow-[4px_4px_0_0_#FFD700] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer text-white font-black rounded-xl active:scale-95"
          >
            <span className="text-[14px] md:text-[16px]">
              {userData.name.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan { from { transform: translateY(-100%); } to { transform: translateY(300%); } }
        .animate-scan { animation: scan 4s linear infinite; }
      `}</style>
    </div>
  );
};

export default Navbar;