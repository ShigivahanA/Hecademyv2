import React, { useContext } from 'react';
import { assets } from '../../assets/assets';
import { Link, useLocation } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { useClerk, UserButton, useUser } from '@clerk/clerk-react';
import { toast } from "../../context/ToastContext";
import axios from 'axios';
import { Radio, Terminal, Cpu, Database, Activity, ShieldCheck } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const { backendUrl, isEducator, setIsEducator, navigate, getToken } = useContext(AppContext);
  const { openSignIn, loaded } = useClerk();
  const { user, isLoaded } = useUser();

  const becomeEducator = async () => {
    try {
      if (isEducator) {
        navigate('/educator');
        return;
      }
      const token = await getToken();
      const { data } = await axios.get(backendUrl + '/api/educator/update-role', { headers: { Authorization: `Bearer ${token}` } });
      if (data.success) {
        toast.success(data.message);
        setIsEducator(true);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div
      className="w-full h-20 py-3 px-6 sm:px-10 md:px-14 lg:px-20 flex items-center justify-between border-b-[2.5px] transition-all duration-300 relative z-[100]"
      style={{
        backgroundColor: '#1D1616',
        borderBottomColor: '#EEEEEE',
        boxShadow: '0 4px 0 0 #D84040'
      }}
    >
      {/* 📟 Tactical Brand Node */}
      <div
        className="flex items-center gap-5 group cursor-pointer"
        onClick={() => navigate('/')}
      >
        <div className="relative">
          {/* Animated Glow Halo */}
          <div className="absolute inset-[-8px] bg-[#D84040]/10 blur-xl rounded-sm opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

          {/* logo Housing: High-Fidelity Industrial Frame */}
          <div className="relative bg-[#0F0A0A] p-2.5 border border-[#EEEEEE]/30 shadow-[4px_4px_0_0_#EEEEEE] group-hover:shadow-none group-hover:translate-x-1 group-hover:translate-y-1 transition-all duration-300 overflow-hidden">
            <img src={assets.logo} alt="Logo" className="w-24 md:w-32 brightness-0 invert group-hover:scale-110 transition-transform duration-500" />

            {/* High-Frequency Scanline Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D84040]/10 to-transparent w-full h-[40%] animate-scan opacity-40 pointer-events-none"></div>

            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-1 h-1 border-t border-l border-[#D84040]"></div>
            <div className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-[#D84040]"></div>
          </div>
        </div>

        <div className="hidden lg:flex flex-col border-l border-white/5 pl-5">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#D84040] animate-pulse shadow-[0_0_8px_#D84040]"></div>
            <span className="text-[10px] font-black text-[#D84040] uppercase tracking-[0.4em] italic leading-none">Hecademy_OS</span>
          </div>
          <div className="flex items-center gap-3 mt-1.5">
            <span className="text-[7px] font-bold text-white/30 uppercase tracking-[0.2em] leading-none">CORE_LINK: STABLE</span>
            <div className="w-[1px] h-2 bg-white/10"></div>
            <span className="text-[7px] font-bold text-[#D84040]/50 uppercase tracking-[0.2em] leading-none">v1.0.57</span>
          </div>
        </div>
      </div>

      {/* 🧭 Central Navigation Matrix */}
      <div className="hidden md:flex items-center gap-12">
        <div className="flex items-center gap-10">
          {user && (
            <div className="flex items-center gap-8">
              {isEducator ? (
                <button
                  onClick={becomeEducator}
                  className="group relative px-6 py-2 bg-transparent text-[#EEEEEE] text-[11px] font-black uppercase tracking-[0.3em] overflow-hidden transition-all"
                >
                  <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors">
                    <Database size={12} className="text-[#D84040]" />
                    Command_Deck
                  </span>
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D84040] scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                </button>
              ) : (
                <div className="flex items-center gap-10">
                  <Link
                    to="/code-editor"
                    className={`group relative py-1 text-[11px] font-black uppercase tracking-[0.3em] transition-all flex items-center gap-2`}
                    style={{ color: location.pathname === '/code-editor' ? '#D84040' : '#EEEEEE' }}
                  >
                    <Terminal size={14} className={location.pathname === '/code-editor' ? "text-[#D84040]" : "text-white/20 group-hover:text-[#D84040] transition-colors"} />
                    Code_Matrix
                    <div className={`absolute -bottom-1 left-0 w-full h-[1px] bg-[#D84040] transition-transform duration-500 origin-right group-hover:origin-left group-hover:scale-x-100 ${location.pathname === '/code-editor' ? 'scale-x-100' : 'scale-x-0'}`}></div>
                  </Link>

                  <div className="w-[1px] h-3 bg-white/5"></div>

                  <Link
                    to='/dashboard'
                    className={`group relative py-1 text-[11px] font-black uppercase tracking-[0.3em] transition-all flex items-center gap-2`}
                    style={{ color: location.pathname === '/dashboard' ? '#D84040' : '#EEEEEE' }}
                  >
                    <Radio size={14} className={location.pathname === '/dashboard' ? "text-[#D84040]" : "text-white/20 group-hover:text-[#D84040] transition-colors"} />
                    Nodal_User
                    <div className={`absolute -bottom-1 left-0 w-full h-[1px] bg-[#D84040] transition-transform duration-500 origin-right group-hover:origin-left group-hover:scale-x-100 ${location.pathname === '/dashboard' ? 'scale-x-100' : 'scale-x-0'}`}></div>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 🔐 High-Fidelity Registry Terminal */}
        {!isLoaded || !loaded ? (
          <div className="animate-pulse w-10 h-10 bg-white/5 border border-white/10 rounded-sm"></div>
        ) : user ? (
          <div className="flex items-center gap-6 group/terminal">
            <div className="hidden xl:flex flex-col items-end">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black text-white uppercase tracking-[0.2em] leading-none">{user.firstName}</span>
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)] animate-pulse"></div>
              </div>
              <span className="text-[8px] font-bold text-white/20 uppercase tracking-[0.3em] mt-1.5">SECURE_ID: 02X9</span>
            </div>

            <div className="relative group/user">
              <div className="absolute inset-[-4px] bg-[#D84040]/15 blur-lg rounded-full opacity-0 group-hover/user:opacity-100 transition-all duration-700"></div>
              <div className="relative p-0.5 border-2 bg-white shadow-[4px_4px_0_0_#D84040] rounded-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all duration-300" style={{ borderColor: '#EEEEEE' }}>
                <UserButton afterSignOutUrl="/" />
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => openSignIn()}
            className="group relative px-8 py-2.5 bg-[#8E1616] border-[2.5px] border-[#EEEEEE] text-white text-[11px] font-black uppercase tracking-[0.4em] italic transition-all hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[4px_4px_0_0_#EEEEEE] active:translate-y-0 active:translate-x-0 active:shadow-none overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              <ShieldCheck size={14} className="group-hover:rotate-12 transition-transform" />
              Join_Terminal
            </span>
            <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
          </button>
        )}
      </div>

      {/* Mobile Navigation Interface */}
      <div className='md:hidden flex items-center gap-5'>
        {user && (
          <div className="flex items-center gap-4 bg-[#F5F5F7]/5 p-1 rounded-lg border border-white/5">
            {isEducator ? (
              <button
                onClick={becomeEducator}
                className="text-[9px] font-black uppercase px-3 py-1.5 bg-[#EEEEEE] text-[#1D1616] rounded-sm shadow-[2px_2px_0_0_#D84040]"
              >
                Board
              </button>
            ) : (
              <div className="flex items-center gap-2 px-2">
                <Link to="/code-editor" className={`text-[10px] font-black uppercase tracking-widest ${location.pathname === '/code-editor' ? 'text-[#D84040]' : 'text-[#EEEEEE]'}`}>Code</Link>
                <div className="w-[1px] h-2 bg-white/20"></div>
                <Link to="/dashboard" className={`text-[10px] font-black uppercase tracking-widest ${location.pathname === '/dashboard' ? 'text-[#D84040]' : 'text-[#EEEEEE]'}`}>User</Link>
              </div>
            )}
          </div>
        )}

        {user ? (
          <div className="p-0.5 border-[2px] bg-white shadow-[2px_2px_0_0_#D84040] rounded-sm" style={{ borderColor: '#EEEEEE' }}>
            <UserButton afterSignOutUrl="/" />
          </div>
        ) : (
          <button
            onClick={() => openSignIn()}
            className="w-11 h-11 flex items-center justify-center border-[2px] bg-[#1D1616] shadow-[2px_2px_0_0_#D84040] group transition-all"
            style={{ borderColor: '#EEEEEE' }}
          >
            <Activity size={20} className="text-[#D84040] group-hover:animate-pulse" />
          </button>
        )}
      </div>

      <style>{`
        @keyframes scan { from { transform: translateY(-100%); } to { transform: translateY(400%); } }
        .animate-scan { animation: scan 6s linear infinite; }
      `}</style>
    </div>
  );
};

export default Navbar;

