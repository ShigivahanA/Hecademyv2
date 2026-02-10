import React from 'react';
import { assets } from '../../assets/assets';
import { Shield, Github, Twitter, Instagram, Globe, Cpu } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#B0E0E6]/10 border-t-[3px] border-[#4B87F8]/10 px-6 md:px-14 py-8 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10 overflow-hidden">
      {/* Aesthetic Backdrop */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#4B87F8]/5 blur-[80px] -z-10 translate-x-1/2 -translate-y-1/2"></div>

      <div className='flex flex-col md:flex-row items-center gap-8 relative z-10'>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white border-[2px] border-[#4B87F8]/10 shadow-[4px_4px_0_0_#4B87F8] rounded-xl transform -rotate-1 hover:rotate-0 transition-transform duration-500">
            <img className='w-24' src={assets.logo} alt="logo" />
          </div>
          <div className='hidden md:block h-8 w-[2px] bg-[#4B87F8]/10'></div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#4B87F8]">
            Hecademy <span className="text-[#FFD700]">©</span> 2026
          </p>
          <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-[#4B87F8]/10"></div>
          <div className="flex items-center gap-2">
            <Cpu size={12} className="text-[#4B87F8]/40" />
            <p className="text-[10px] font-black text-[#4B87F8]/30 uppercase tracking-[0.2em] italic">
              Instructor Intelligence Portal
            </p>
          </div>
        </div>
      </div>

      <div className='flex items-center gap-6 relative z-10'>
        {[
          { icon: <Twitter size={18} />, href: "https://x.com/shigivahan_a" },
          { icon: <Instagram size={18} />, href: "https://www.instagram.com/hijkaay/" },
          { icon: <Github size={18} />, href: "#" }
        ].map((social, i) => (
          <a
            key={i}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-white border-2 border-[#4B87F8]/5 flex items-center justify-center text-[#4B87F8]/40 hover:text-[#4B87F8] hover:border-[#4B87F8]/20 hover:shadow-[4px_4px_0_0_#B0E0E6] transition-all duration-300"
          >
            {social.icon}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;