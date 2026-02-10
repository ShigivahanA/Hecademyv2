import React, { useState, useContext } from 'react';
import { assets } from '../../assets/assets';
import { useNavigate } from "react-router-dom";
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import { Mail, ArrowRight, Github, Twitter, Linkedin, Instagram, Globe, ShieldCheck } from 'lucide-react';

const Footer = () => {
  const { backendUrl } = useContext(AppContext);
  const [result, setResult] = useState("");
  const navigate = useNavigate();

  const onSubscribe = async (event) => {
    event.preventDefault();
    setResult("Subscribing...");

    try {
      const formData = new FormData(event.target);
      const email = formData.get("email");

      const { data } = await axios.post(backendUrl + '/api/newsletter/subscribe', { email });

      if (data.success) {
        setResult("Successfully Subscribed 🎉");
        event.target.reset();
      } else if (data.message === "Already subscribed") {
        setResult("Already Subscribed! Check your Emails for latest updates.");
      } else {
        setResult(data.message || "Subscription Error");
      }
    } catch (error) {
      setResult("Connection Error");
    }
  };

  return (
    <footer className="w-full bg-[#B0E0E6] border-t-[4px] border-[#4B87F8] relative overflow-hidden">

      {/* 🌐 Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none select-none overflow-hidden hidden md:block">
        <div className="absolute -top-24 -left-24 w-96 h-96 border-[40px] border-[#4B87F8] rotate-12"></div>
        <div className="absolute bottom-40 right-10 text-[20rem] font-black text-[#4B87F8] leading-none opacity-10">HEC</div>
      </div>

      <div className="relative z-10 flex flex-col">

        {/* 🏗️ Core Footer Matrix */}
        <div className="flex flex-col lg:flex-row border-b-[4px] border-[#4B87F8]">

          {/* Brand & Manifesto Module */}
          <div className="flex-[1.5] p-6 sm:p-10 md:p-16 border-b-[4px] lg:border-b-0 lg:border-r-[4px] border-[#4B87F8]">
            <div className="bg-white p-2.5 inline-block mb-8 md:mb-10 shadow-[4px_4px_0_0_#FFD700] border-[2px] border-[#4B87F8]">
              <img src={assets.logo} alt="logo" className="w-32 md:w-40 h-auto object-contain" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase italic leading-[0.9] text-[#4B87F8] mb-6 md:mb-8 tracking-tighter">
              Redefining <br className="hidden sm:block" />
              <span className="text-[#FFD700] drop-shadow-[2px_2px_0_#4B87F8]">Digital_Education</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-tight text-[#4B87F8]/70 max-w-md leading-relaxed italic mb-8 md:mb-12">
              Empowering the next generation of engineers and creators through high-intensity, expert-led learning paths.
            </p>

            {/* Social Command Center */}
            <div className="flex flex-wrap gap-3 md:gap-4">
              {[Github, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <button key={i} className="w-10 h-10 md:w-12 md:h-12 bg-white border-[2.5px] border-[#4B87F8] rounded-xl flex items-center justify-center text-[#4B87F8] hover:bg-[#FFD700] hover:translate-y-[-4px] transition-all shadow-[3px_3px_0_0_#4B87F8] hover:shadow-none">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Hub */}
          <div className="flex-1 p-8 md:p-16 border-b-[4px] lg:border-b-0 lg:border-r-[4px] border-[#4B87F8] bg-white/30 backdrop-blur-sm">
            <h3 className="text-xs font-black uppercase tracking-[0.5em] text-[#4B87F8] mb-12 flex items-center gap-3">
              <div className="w-2 h-2 bg-[#FFD700] rotate-45"></div>
              Quick_Links
            </h3>
            <div className="flex flex-col gap-y-4 md:gap-y-6">
              {[
                { label: "Home", path: "/" },
                { label: "Courses", path: "/course-list" },
                { label: "Blogs", path: "/blogs" },
                { label: "About", path: "/about" },
                { label: "Contact", path: "/contact" },
                { label: "Privacy", path: "/privacy-policy" }
              ].map((link, i) => (
                <button
                  key={i}
                  onClick={() => { navigate(link.path); window.scrollTo(0, 0); }}
                  className="group flex items-center gap-2 text-[10px] sm:text-xs md:text-sm font-black uppercase italic text-[#4B87F8] hover:text-[#FFD700] transition-colors text-left"
                >
                  <span className="w-0 group-hover:w-3 h-[2px] bg-[#FFD700] transition-all"></span>
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Newsletter & Comms Module */}
          <div className="flex-1 p-8 md:p-16 bg-[#4B87F8] text-white">
            <h3 className="text-xs font-black uppercase tracking-[0.5em] text-[#FFD700] mb-10 flex items-center gap-3">
              <Mail size={16} />
              Newsletter
            </h3>
            <p className="text-sm font-bold uppercase tracking-tight mb-8 leading-tight italic opacity-90">
              Subscribe to our newsletter for the latest updates and resources.
            </p>

            <form onSubmit={onSubscribe} className="space-y-4">
              <div className="relative group">
                <input
                  className="w-full bg-white/10 border-[3px] border-white/20 text-white font-black uppercase tracking-widest placeholder:text-white/30 outline-none h-14 px-5 transition-all focus:border-[#FFD700] focus:bg-white/20"
                  type="email"
                  placeholder="Your Email Address..."
                  name="email"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full h-14 bg-[#FFD700] text-[#4B87F8] border-[3px] border-white font-black uppercase tracking-[0.2em] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none shadow-[6px_6px_0_0_white] flex items-center justify-center gap-3 active:scale-95"
              >
                Subscribe <ArrowRight size={18} />
              </button>
            </form>

            {result && (
              <div className="mt-4 md:mt-6 flex items-center gap-2 md:gap-3">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#FFD700] animate-ping rounded-full"></div>
                <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD700]">
                  {result}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 🏷️ Compliance & Attribution Section */}
        <div className="px-6 sm:px-10 md:px-16 py-8 md:py-10 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-10 text-center md:text-left">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-center md:justify-start gap-3 opacity-40">
              <ShieldCheck size={14} className="text-[#4B87F8]" />
              <span className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Security_Certified</span>
            </div>
            <p className="text-[10px] md:text-[11px] font-black uppercase italic text-[#4B87F8]">
              2026 © HECADEMY // ALL SYSTEMS OPERATIONAL.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end w-full md:w-auto">
            <span className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.4em] text-[#4B87F8] opacity-30 mb-2 md:mb-3">Architect_Registry</span>
            <div className="flex flex-wrap justify-center md:justify-end gap-x-4 sm:gap-x-6 gap-y-2 text-[9px] md:text-[10px] font-black uppercase italic text-[#4B87F8]">
              {["Jaianandakrishnaa_K", "Shigivahan_A", "Charan_Vivek_Raj_R"].map((name, i) => (
                <span key={i} className="hover:text-[#FFD700] transition-colors cursor-crosshair">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 🏁 Terminal Bottom Bar */}
        <div className="bg-[#4B87F8] py-2 px-4 md:px-8 overflow-hidden">
          <div className="flex gap-4 md:gap-8 animate-infinite-scroll whitespace-nowrap min-w-max">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="text-[7px] md:text-[8px] font-black text-white/50 uppercase tracking-[0.6em] md:tracking-[1em]">
                             // HECADEMY_CORE_V.2.0.2.6 // SECURE_LEARNING_ENVIRONMENT //
              </span>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
