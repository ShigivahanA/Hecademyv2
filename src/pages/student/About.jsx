import React, { useEffect, useState } from "react";
import Footer from "../../components/student/Footer";
import Loading from "../../components/student/Loading";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Target, Rocket, Users, ShieldCheck, ChevronRight } from "lucide-react";

const About = () => {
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
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8] italic">Our Mission</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-[#4B87F8] leading-none">
            About <span className="text-[#FFD700]">Hecademy</span>
          </h1>
          <div className="flex items-center gap-3 mt-4 text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">
            <span onClick={() => navigate("/")} className="hover:text-[#4B87F8] cursor-pointer transition-colors text-[#4B87F8]">Home</span>
            <span>/</span>
            <span className="text-[#4B87F8] italic">Our Roadmap</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* 📄 Main Content Hub */}
          <div className="lg:col-span-8 space-y-16">

            {/* Goal Module */}
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="flex items-center gap-6 mb-8">
                <Target className="text-[#4B87F8]" size={24} />
                <h2 className="text-2xl font-black uppercase italic text-[#4B87F8] tracking-tighter">Our Goal</h2>
                <div className="h-0.5 flex-grow bg-[#4B87F8]/5 rounded-full"></div>
              </div>
              <div className="bg-white border-l-8 border-[#FFD700] p-10 md:p-14 rounded-r-[3rem] shadow-[20px_20px_0_0_#4B87F805] relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-1000">
                  <Sparkles size={120} />
                </div>
                <p className="text-lg md:text-2xl font-bold leading-relaxed text-[#4B87F8]/80 italic relative z-10">
                  Hecademy was started to make learning easy, personal, and useful for everyone. We believe technology should help you learn anything you want.
                </p>
              </div>
            </motion.section>

            {/* Story Module */}
            <motion.section
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-6">
                <Rocket className="text-[#4B87F8]" size={24} />
                <h2 className="text-2xl font-black uppercase italic text-[#4B87F8] tracking-tighter">Our Story</h2>
              </div>
              <div className="space-y-8 text-[#4B87F8]/60 font-bold uppercase text-[11px] md:text-xs leading-loose italic max-w-3xl">
                <p className="border-l-2 border-[#4B87F8]/10 pl-8">
                  Hecademy began with teachers who wanted to make online learning more exciting. Most sites just let you watch; we help you actually do.
                </p>
                <p className="border-l-2 border-[#4B87F8]/10 pl-8">
                  After lots of hard work, we built a site that is easy to use and ready for the future of learning.
                </p>
              </div>
            </motion.section>

            {/* Values Technical Matrix */}
            <section className="space-y-10">
              <div className="flex items-center gap-6">
                <ShieldCheck className="text-[#4B87F8]" size={24} />
                <h2 className="text-2xl font-black uppercase italic text-[#4B87F8] tracking-tighter">Our Beliefs</h2>
                <div className="h-0.5 flex-grow bg-[#4B87F8]/5 rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { title: "Care", desc: "Building tools that truly help you learn.", icon: "01" },
                  { title: "New Ideas", desc: "Always finding better ways to teach.", icon: "02" },
                  { title: "Honesty", desc: "Teaching you real skills with real results.", icon: "03" },
                  { title: "Friends", desc: "A big group of people helping each other grow.", icon: "04" }
                ].map((val, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -5 }}
                    className="p-8 bg-white border-2 border-[#4B87F8]/5 rounded-3xl hover:border-[#4B87F8] transition-all relative overflow-hidden shadow-sm"
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-[0.03] font-black text-6xl italic text-[#4B87F8]">{val.icon}</div>
                    <h3 className="text-[#FFD700] font-black uppercase tracking-widest text-sm mb-3 italic">{val.title}</h3>
                    <p className="text-[10px] font-bold text-[#4B87F8]/50 leading-relaxed uppercase italic">{val.desc}</p>
                  </motion.div>
                ))}
              </div>
            </section>

          </div>

          {/* 📡 Side HUD Column */}
          <div className="lg:col-span-4 space-y-12">

            {/* Leadership Council Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#4B87F8] p-10 rounded-[3rem] text-white relative shadow-2xl overflow-hidden group shadow-[#4B87F8]/20"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[100px] pointer-events-none"></div>
              <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-10 border-b border-white/10 pb-6">
                The <span className="text-[#FFD700]">Founders</span>
              </h3>

              <div className="space-y-8">
                {[
                  { name: "Jaianandakrishnaa K", role: "Design / Build" },
                  { name: "Shigivahan A", role: "Servers / Speed" },
                  { name: "Charan Vivek Raj R", role: "Smart AI / Look" }
                ].map((lead, i) => (
                  <div key={i} className="flex flex-col border-l-2 border-[#FFD700]/40 hover:border-[#FFD700] transition-all pl-6 group/item">
                    <span className="text-sm font-black uppercase italic text-white group-hover/item:text-[#FFD700] transition-colors">{lead.name}</span>
                    <span className="text-[9px] font-bold uppercase text-white/50 mt-1 tracking-widest">{lead.role}</span>
                  </div>
                ))}
              </div>

              <div className="mt-12 flex items-center justify-between opacity-30 pt-6 border-t border-white/10">
                <span className="text-[9px] font-black uppercase tracking-[0.3em]">EST. 2024</span>
                <div className="flex gap-1.5">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Performance HUD */}
            <div className="p-10 bg-white rounded-[3.5rem] border-2 border-[#4B87F8]/5 shadow-[12px_12px_0_0_#4B87F805] space-y-10">
              <div className="flex items-center gap-3">
                <Users className="text-[#4B87F8]" size={20} />
                <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40 italic">Global Stats</span>
              </div>

              <div className="space-y-8">
                <div>
                  <h4 className="text-4xl font-black italic text-[#4B87F8]">99.2%</h4>
                  <span className="text-[9px] font-black uppercase text-[#FFD700] italic tracking-widest">Happy Students</span>
                </div>
                <div>
                  <h4 className="text-4xl font-black italic text-[#4B87F8]">GLOBAL</h4>
                  <span className="text-[9px] font-black uppercase text-[#FFD700] italic tracking-widest">Always Online</span>
                </div>
              </div>

              <div className="pt-8 border-t border-[#4B87F8]/5">
                <p className="text-[9px] font-black uppercase leading-relaxed text-[#4B87F8]/20 italic">
                  Servers: Live <br />
                  Data: 100% OK
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Join the Revolution CTA */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="mt-32 p-12 md:p-20 text-center bg-white border-[6px] border-[#4B87F8]/5 rounded-[4rem] relative overflow-hidden group shadow-2xl"
        >
          <div className="absolute top-0 right-0 p-12 opacity-[0.03] rotate-12 group-hover:rotate-0 transition-transform duration-1000 text-[#4B87F8]">
            <Rocket size={180} />
          </div>

          <div className="relative z-10 space-y-10">
            <div className="inline-flex items-center gap-3 bg-[#B0E0E6]/10 px-4 py-2 rounded-xl">
              <div className="w-2 h-2 rounded-full bg-[#FFD700] animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8] italic">Get Started</span>
            </div>

            <h2 className="text-3xl md:text-6xl font-black uppercase italic text-[#4B87F8] leading-none tracking-tighter max-w-2xl mx-auto">Ready to start your <span className="text-[#FFD700]">Legacy?</span></h2>

            <button
              onClick={() => navigate('/course-list')}
              className="px-12 py-6 bg-[#4B87F8] text-white font-black uppercase tracking-[0.4em] text-xs rounded-2xl shadow-[12px_12px_0_0_#FFD700] hover:shadow-none hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all active:scale-95"
            >
              Start Learning
            </button>
          </div>
        </motion.div>

      </div>
      <Footer />
    </div>
  );
};

export default About;
