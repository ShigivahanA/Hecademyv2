import React, { useContext } from 'react';
import { assets } from '../../assets/assets';
import { Link } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { UserButton, useUser } from '@clerk/clerk-react';
import { ShieldCheck, Activity, Terminal } from 'lucide-react';

const Navbar = ({ bgColor }) => {
  const { isEducator } = useContext(AppContext)
  const { user } = useUser()

  return isEducator && user && (
    <div className={`w-full h-20 md:h-24 sticky top-0 px-6 md:px-12 flex items-center justify-between border-b border-black/5 bg-white/80 backdrop-blur-xl transition-all duration-500 z-[100] ${bgColor}`}>
      {/* 📟 Tactical Brand Node */}
      <div className="flex items-center gap-5 group">
        <Link to="/" className="relative">
          <div className="absolute inset-[-6px] bg-[#D84040]/5 blur-lg rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
          <div className="relative bg-[#F5F5F7] p-2 md:p-2.5 rounded-xl border border-black/5 shadow-sm group-hover:border-[#D84040]/20 transition-all overflow-hidden">
            <img src={assets.logo} alt="Logo" className="w-24 md:w-32 transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D84040]/10 to-transparent w-full h-[40%] animate-scan opacity-40 pointer-events-none"></div>
          </div>
        </Link>

        <div className="hidden sm:flex flex-col border-l border-black/5 pl-5">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#D84040] animate-pulse"></div>
            <span className="text-[10px] font-black text-[#1D1616] uppercase tracking-[0.4em] italic leading-none">Command_Deck</span>
          </div>
          <span className="text-[8px] font-bold text-black/20 uppercase tracking-[0.2em] mt-1 ml-4">Authorized_Access_Only</span>
        </div>
      </div>

      {/* 🔐 Registry Terminal */}
      <div className="flex items-center gap-6">
        <div className="hidden lg:flex flex-col items-end">
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end">
              <span className="text-[9px] font-black text-black/20 uppercase tracking-widest leading-none mb-1">Status: Operational</span>
              <span className="text-[11px] font-black text-[#1D1616] uppercase tracking-[0.1em]">{user.fullName}</span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] border border-black/5 flex items-center justify-center text-[#D84040]">
              <ShieldCheck size={20} />
            </div>
          </div>
        </div>

        <div className="relative group/user">
          <div className="absolute inset-[-4px] bg-[#D84040]/10 blur-xl rounded-full opacity-0 group-hover/user:opacity-100 transition-all duration-700"></div>
          <div className="relative p-1 bg-white border border-black/5 rounded-full shadow-sm hover:border-[#D84040]/30 transition-all">
            <UserButton appearance={{
              elements: {
                userButtonAvatarBox: "w-9 h-9 md:w-11 md:h-11"
              }
            }} />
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