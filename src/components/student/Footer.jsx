import React, { useState } from 'react';
import { assets } from '../../assets/assets';
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const [result, setResult] = useState("");
  const navigate = useNavigate();

  const onSubscribe = async (event) => {
    event.preventDefault();
    setResult("SUBSCRIBING...");
    const formData = new FormData(event.target);
    formData.append("access_key", "1f07a246-8e45-494d-9e60-ceb5c03925fc");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      setResult("SYSTEM_SYNC_SUCCESS 🎉");
      event.target.reset();
    } else {
      setResult("SYNC_ERROR_RETRY");
    }
  };

  return (
    <footer className="w-full mt-20 border-t-[3px]" style={{ backgroundColor: '#1D1616', borderColor: '#EEEEEE' }}>
      <div className="flex flex-col md:flex-row items-stretch md:px-16 lg:px-24">

        {/* Brand Module */}
        <div className="flex flex-col p-10 md:p-16 border-b md:border-b-0 md:border-r border-white/10 flex-1">
          <div className="bg-white p-2 inline-block self-start mb-8 shadow-[4px_4px_0_0_#D84040]">
            <img src={assets.logo} alt="logo" className="w-32 h-auto object-contain" />
          </div>
          <p className="text-sm font-bold uppercase tracking-tight leading-relaxed opacity-60 italic" style={{ color: '#EEEEEE' }}>
            Architecting cognitive superiority through <br /> high-fidelity learning modules and <br /> terminal-level intelligence.
          </p>
          <div className="mt-8 flex gap-4">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D84040' }}></div>
            <div className="w-12 h-px bg-white/20 self-center"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30" style={{ color: '#EEEEEE' }}>V.2026_CORE</span>
          </div>
        </div>

        {/* Links Module */}
        <div className="flex flex-col p-10 md:p-16 border-b md:border-b-0 md:border-r border-white/10 w-full md:w-auto md:min-w-[300px]">
          <h2 className="text-xs font-black uppercase tracking-[0.4em] mb-10" style={{ color: '#D84040' }}>
            SITE_MAP // NAV_V.1
          </h2>
          <ul className="flex flex-col gap-4 text-sm font-black uppercase italic">
            {[
              { label: "Home_Start", path: "/" },
              { label: "About_Core", path: "/about" },
              { label: "Contact_Link", path: "/contact" },
              { label: "Privacy_Protocols", path: "/privacy-policy" }
            ].map((link, i) => (
              <li key={i}>
                <button
                  onClick={() => navigate(link.path)}
                  className="group flex items-center gap-3 transition-all hover:translate-x-2"
                  style={{ color: '#EEEEEE' }}
                >
                  <span className="w-0 group-hover:w-4 h-px bg-[#D84040] transition-all"></span>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Module */}
        <div className="flex flex-col p-10 md:p-16 flex-1">
          <h2 className="text-xs font-black uppercase tracking-[0.4em] mb-10" style={{ color: '#D84040' }}>
            SIGNAL_FEED // NEWS_SYNC
          </h2>
          <p className="text-sm font-bold uppercase tracking-tight opacity-60 mb-8 leading-tight" style={{ color: '#EEEEEE' }}>
            Deploy latest archives and <br /> technical resources to your terminal.
          </p>
          <form onSubmit={onSubscribe} className="flex flex-col gap-3">
            <div className="relative group">
              <input
                className="w-full bg-white/5 border-[2px] text-white font-black uppercase tracking-widest placeholder:opacity-20 outline-none h-12 px-4 transition-all focus:border-[#D84040] focus:bg-white/10"
                style={{ borderColor: '#EEEEEE' }}
                type="email"
                placeholder="ENTER_EMAIL..."
                name="email"
                required
              />
              <div className="absolute top-0 right-0 h-full w-1 bg-[#D84040] opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
            </div>
            <button
              type="submit"
              className="h-12 border-[2px] font-black uppercase tracking-[0.2em] transition-all active:translate-y-1"
              style={{ backgroundColor: '#D84040', color: '#1D1616', borderColor: '#EEEEEE', boxShadow: '4px 4px 0 0 #EEEEEE' }}
            >
              SUBSCRIBE_SYNC
            </button>
          </form>

          {result && (
            <p className="mt-4 text-[10px] font-black uppercase tracking-[0.2em] animate-pulse" style={{ color: result.includes("SUCCESS") ? '#4ADE80' : '#D84040' }}>
              {result}
            </p>
          )}
        </div>
      </div>

      {/* Copyright Module */}
      <div className="border-t border-white/10 py-8 px-4 flex flex-col md:flex-row justify-between items-center gap-6" style={{ backgroundColor: '#1D1616' }}>
        <div className="flex flex-col items-center md:items-start">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 mb-2" style={{ color: '#EEEEEE' }}>Copyright_Archive</span>
          <p className="text-[11px] font-black uppercase italic" style={{ color: '#EEEEEE' }}>
            2026 © HECADEMY_SYSTEMS // ALL_PERMISSIONS_LOCKED.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 mb-2" style={{ color: '#EEEEEE' }}>Architects</span>
          <p className="flex flex-wrap justify-center md:justify-end gap-x-4 gap-y-1 text-[10px] font-black uppercase italic" style={{ color: '#EEEEEE' }}>
            <span>Jaianandakrishnaa_K</span>
            <span className="opacity-20">/</span>
            <span>Shigivahan_A</span>
            <span className="opacity-20">/</span>
            <span>Charan_Vivek_Raj_R</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
