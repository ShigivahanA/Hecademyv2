import React from 'react';
import { assets } from '../../assets/assets';
import { Shield, Github, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-black/5 px-6 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
      <div className='flex flex-col md:flex-row items-center gap-6'>
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-[#1D1616] rounded-lg">
            <img className='w-20 brightness-0 invert' src={assets.logo} alt="logo" />
          </div>
          <div className='hidden md:block h-6 w-px bg-black/10'></div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-black/40">
            Hecademy_OS © 2026
          </p>
          <div className="hidden md:block w-1 h-1 rounded-full bg-black/10"></div>
          <p className="text-[9px] font-bold text-black/20 uppercase tracking-widest">
            Tactical_Instructor_Control_Interface
          </p>
        </div>
      </div>

      <div className='flex items-center gap-6'>
        {[
          { icon: <Twitter size={16} />, href: "https://x.com/shigivahan_a" },
          { icon: <Instagram size={16} />, href: "https://www.instagram.com/hijkaay/" },
          { icon: <Github size={16} />, href: "#" }
        ].map((social, i) => (
          <a
            key={i}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black/20 hover:text-[#D84040] transition-colors duration-300"
          >
            {social.icon}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;