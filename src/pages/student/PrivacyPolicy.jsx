import React, { useEffect, useState } from "react";
import Footer from "../../components/student/Footer";
import Loading from "../../components/student/Loading";
import { useNavigate } from "react-router-dom";
import { Lock, ShieldCheck, Eye, Database, Globe, UserCheck, ChevronRight, Sparkles, Cpu } from "lucide-react";
import { motion } from "framer-motion";

const PrivacyPolicy = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="bg-[#B0E0E6]/10 min-h-screen flex flex-col selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">

      <div className="flex-grow relative md:px-36 px-6 py-16 lg:py-24 text-left overflow-hidden">

        {/* Backdrop Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#4B87F8]/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>

        {/* 🏔️ Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-4 mb-20 border-b-2 border-[#4B87F8]/10 pb-12"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-1 bg-[#FFD700] rounded-full"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8] italic">Our Promises</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-[#4B87F8] leading-none">
            Privacy <span className="text-[#FFD700]">Policy</span>
          </h1>
          <div className="flex items-center gap-3 mt-4 text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">
            <span onClick={() => navigate("/")} className="hover:text-[#4B87F8] cursor-pointer transition-colors text-[#4B87F8]">Home</span>
            <span>/</span>
            <span className="text-[#4B87F8] italic">Safety Rules</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* 📄 Main Content Hub */}
          <div className="lg:col-span-8 space-y-16">

            {/* Policy Info */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white border-2 border-[#4B87F8]/5 p-8 rounded-3xl shadow-[12px_12px_0_0_#4B87F805] flex flex-wrap gap-12 items-center"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[8px] font-black uppercase tracking-widest text-[#4B87F8]/40 italic">Version</span>
                <span className="text-xs font-black text-[#4B87F8]">V.2.0 ACTIVE</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[8px] font-black uppercase tracking-widest text-[#4B87F8]/40 italic">Last Updated</span>
                <span className="text-xs font-black text-[#4B87F8]">OCT_2025</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[8px] font-black uppercase tracking-widest text-[#4B87F8]/40 italic">Status</span>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-xs font-black text-green-600 uppercase">Secure</span>
                </div>
              </div>
            </motion.div>

            {/* Introduction */}
            <section className="border-l-4 border-[#FFD700] pl-8">
              <p className="text-base md:text-lg font-bold text-[#4B87F8]/60 uppercase leading-relaxed text-justify italic">
                Keeping your data safe is our main goal. This page explains how we collect and use your information. We want to be clear so you feel safe using Hecademy.
              </p>
            </section>

            {/* Section 01: What We Collect */}
            <section className="space-y-10">
              <div className="flex items-center gap-6">
                <span className="text-3xl font-black italic text-[#4B87F8]/20">01</span>
                <h2 className="text-2xl font-black uppercase italic text-[#4B87F8] tracking-tighter">What We Collect</h2>
                <div className="h-0.5 flex-grow bg-[#4B87F8]/5 rounded-full"></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { label: "Your Profile", desc: "Names and emails you use to join Hecademy." },
                  { label: "Your Progress", desc: "Your scores, course history, and certificates." },
                  { label: "Browser Info", desc: "Information about the device you use to learn." },
                  { label: "Payment Info", desc: "Secure details for any courses you buy." }
                ].map((item, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-[#4B87F8]/5 group hover:border-[#4B87F8]/20 transition-all">
                    <div className="flex items-center gap-4 mb-2">
                      <div className="w-2 h-2 rounded-full bg-[#FFD700] group-hover:scale-125 transition-transform"></div>
                      <span className="text-[10px] font-black uppercase text-[#4B87F8] tracking-widest">{item.label}</span>
                    </div>
                    <p className="text-[11px] font-bold text-[#4B87F8]/40 uppercase italic leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 02: How We Use It */}
            <section className="bg-[#4B87F8] rounded-[2.5rem] p-10 md:p-14 text-white relative overflow-hidden group shadow-2xl shadow-[#4B87F8]/20">
              <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:rotate-12 transition-transform duration-1000">
                <ShieldCheck size={120} />
              </div>
              <div className="relative z-10 space-y-10">
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-black italic text-[#FFD700]">02</span>
                  <h2 className="text-2xl font-black uppercase italic tracking-tighter">How We Use It</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {[
                    { icon: <Sparkles size={18} />, text: "Recommending courses you might like." },
                    { icon: <Database size={18} />, text: "Sending you earned certificates." },
                    { icon: <Cpu size={18} />, text: "Making the website work faster for you." },
                    { icon: <Lock size={18} />, text: "Keeping your account and data safe." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-[#FFD700] group-hover:bg-[#FFD700] group-hover:text-[#4B87F8] transition-all">
                        {item.icon}
                      </div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#FFFFFF]/80 leading-relaxed italic">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </div>

          {/* 📡 Sidebar View */}
          <div className="lg:col-span-4 space-y-10">

            <div className="bg-white rounded-[2rem] p-10 border-2 border-[#4B87F8]/5 shadow-[16px_16px_0_0_#4B87F805] sticky top-24 space-y-8">
              <div className="flex items-center justify-between border-b-2 border-[#4B87F8]/5 pb-6">
                <div className="space-y-1">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#4B87F8]/40 italic">Our Health</span>
                  <h3 className="text-xl font-black italic uppercase text-[#4B87F8] tracking-tighter">Safety Status</h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#B0E0E6]/20 flex items-center justify-center text-[#4B87F8]">
                  <ShieldCheck size={24} />
                </div>
              </div>

              <div className="space-y-6">
                {[
                  { label: "Trust Score", val: "95%", color: "bg-[#4B87F8]" },
                  { label: "Safety Level", val: "A+", color: "bg-[#FFD700]" }
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-[#4B87F8]/40 italic">
                      <span>{item.label}</span>
                      <span>{item.val}</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#4B87F8]/5 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} w-full`} style={{ width: item.val === 'A+' ? '100%' : '95%' }}></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-[#4B87F8]/5 space-y-4">
                <p className="text-[10px] font-black uppercase italic text-[#4B87F8]/40 leading-relaxed tracking-widest">
                  Global Rules: <br /> GDPR // ISO_27001
                </p>
                <div className="flex gap-2">
                  <div className="px-3 py-1 bg-[#4B87F8] text-white text-[8px] font-black uppercase rounded-lg">TRUSTED</div>
                  <div className="px-3 py-1 bg-[#FFD700] text-[#4B87F8] text-[8px] font-black uppercase rounded-lg">SECURE</div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Final Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 border-2 border-dashed border-[#4B87F8]/20 rounded-[3rem] text-center"
        >
          <p className="text-[10px] md:text-xs font-black uppercase italic text-[#4B87F8]/30 max-w-2xl mx-auto leading-relaxed tracking-widest">
            By using Hecademy, you agree to these safety rules. We update this page often to keep you safe.
          </p>
        </motion.div>

      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
