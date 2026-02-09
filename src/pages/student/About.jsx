import React, { useEffect, useState } from "react";
import Footer from "../../components/student/Footer";
import Loading from "../../components/student/Loading";
import { useNavigate } from "react-router-dom";

const About = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="bg-[#F5F5F7]">
      <div className="relative md:px-36 px-8 py-20 text-left min-h-screen">

        {/* Environment Header */}
        <div className="flex flex-col gap-2 mb-20 border-b-4 border-[#1D1616] pb-10">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[#D84040]"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#1D1616]/40">MISSION_CONTROL // CORE_IDENTITY</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-[#1D1616] leading-none">
            ABOUT_<span className="text-[#D84040]">HECADEMY</span>
          </h1>
          <div className="flex items-center gap-2 mt-4">
            <span onClick={() => navigate("/")} className="text-[10px] font-black uppercase text-[#D84040] cursor-pointer hover:underline">ROOT_DIR</span>
            <span className="text-[10px] font-black opacity-20">/</span>
            <span className="text-[10px] font-black uppercase opacity-60">IDENTITY_FILE</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-16">

            {/* Vision Module */}
            <section className="relative">
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-2xl font-black uppercase italic text-[#1D1616]">THE_VISION</h2>
                <div className="h-px flex-grow bg-[#1D1616]/10"></div>
              </div>
              <div className="bg-white border-l-8 border-[#D84040] p-8 shadow-[12px_12px_0_0_rgba(29,22,22,0.05)]">
                <p className="text-lg md:text-xl font-bold leading-relaxed text-[#1D1616]">
                  Hecademy was founded with a single vision — to make learning accessible, personalized, and meaningful for everyone. In a world where education is rapidly evolving, we believe that technology can bridge the gap between curiosity and capability.
                </p>
              </div>
            </section>

            {/* Story Module */}
            <section>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-2xl font-black uppercase italic text-[#1D1616]">OUR_STORY</h2>
                <div className="h-px flex-grow bg-[#1D1616]/10"></div>
              </div>
              <div className="space-y-6 text-gray-500 font-bold uppercase text-xs md:text-sm leading-loose">
                <p>
                  Hecademy began as a small idea between a group of passionate learners and educators who wanted to revolutionize the way students engage with online education. We noticed that most online learning platforms focused solely on delivering video content but lacked engagement, personalization, and practical interaction.
                </p>
                <p>
                  Over countless nights of brainstorming, designing, and building, we created Hecademy — a smart, intuitive, and inclusive learning platform that goes beyond traditional e-learning.
                </p>
              </div>
            </section>

            {/* Values Technical Matrix */}
            <section>
              <div className="flex items-center gap-4 mb-10">
                <h2 className="text-2xl font-black uppercase italic text-[#1D1616]">CORE_VALUES_MATRIX</h2>
                <div className="h-px flex-grow bg-[#1D1616]/10"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: "Empathy", desc: "Understanding the learner's journey to create inclusive, stress-free tools." },
                  { title: "Innovation", desc: "Constant exploration of AI, data viz, and gamification for dynamic learning." },
                  { title: "Integrity", desc: "Ethical education and completely transparent learning outcomes." },
                  { title: "Community", desc: "A network of learners and mentors helping each other achieve dominance." }
                ].map((val, i) => (
                  <div key={i} className="group p-6 bg-white border-2 border-[#1D1616]/10 hover:border-[#1D1616] transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 opacity-10 font-black text-4xl italic group-hover:opacity-20 transition-opacity">0{i + 1}</div>
                    <h3 className="text-[#D84040] font-black uppercase tracking-widest text-sm mb-2 italic">PROTOCOL_{val.title.toUpperCase()}</h3>
                    <p className="text-[11px] font-bold text-gray-400 leading-relaxed uppercase">{val.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience & Future */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
              <div className="space-y-4">
                <h3 className="text-lg font-black uppercase italic text-[#1D1616] border-b-2 border-[#1D1616] pb-2">THE_EXPERIENCE</h3>
                <p className="text-[11px] font-bold text-gray-400 uppercase leading-loose">
                  Interactive dashboards. Leaderboards. Integrated code editors. Every feature in Hecademy was crafted with technical purpose to ensure you truly understand the concepts.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-black uppercase italic text-[#1D1616] border-b-2 border-[#1D1616] pb-2">THE_FUTURE</h3>
                <p className="text-[11px] font-bold text-gray-400 uppercase leading-loose">
                  Integrating deeper with the global ecosystem. AI-driven mentorship, adaptive difficulty, and verified certification frameworks. The roadmap is aggressive.
                </p>
              </div>
            </section>

          </div>

          {/* Side HUD Column */}
          <div className="lg:col-span-4 space-y-12">

            {/* Leadership Council Card */}
            <div className="bg-[#1D1616] p-8 text-white relative shadow-[12px_12px_0_0_#D84040]">
              <div className="absolute top-4 right-4 text-[8px] font-black opacity-30 tracking-[0.5em]">AUTH_STBL</div>
              <h3 className="text-xl font-black uppercase italic tracking-tighter mb-8 border-b border-white/10 pb-4">
                LEADERSHIP_<span className="text-[#D84040]">COUNCIL</span>
              </h3>

              <div className="space-y-6">
                {[
                  { name: "Jaianandakrishnaa K", role: "Co-Founder / Architect" },
                  { name: "Shigivahan A", role: "Co-Founder / Systems" },
                  { name: "Charan Vivek Raj R", role: "Co-Founder / Intelligence" }
                ].map((lead, i) => (
                  <div key={i} className="flex flex-col border-l-2 border-[#D84040]/30 hover:border-[#D84040] transition-colors pl-4">
                    <span className="text-xs font-black uppercase italic text-[#EEEEEE]">{lead.name}</span>
                    <span className="text-[9px] font-bold uppercase text-[#D84040] opacity-60 mt-1">{lead.role}</span>
                  </div>
                ))}
              </div>

              <div className="mt-12 flex items-center justify-between opacity-20 border-t border-white/5 pt-4">
                <span className="text-[8px] font-black uppercase tracking-widest">EST. 2024</span>
                <div className="flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 bg-white"></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Static Stats HUD */}
            <div className="p-8 border-4 border-[#1D1616] bg-white text-[#1D1616]">
              <div className="flex flex-col gap-8">
                <div>
                  <span className="text-[10px] font-black uppercase opacity-40 block mb-1">SYSTEM_REACH</span>
                  <span className="text-4xl font-black italic">GLOBAL</span>
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase opacity-40 block mb-1">LEARNER_SYNC_RATE</span>
                  <span className="text-4xl font-black italic">99.2%</span>
                </div>
                <div className="pt-4 border-t-2 border-dashed border-[#1D1616]/10">
                  <p className="text-[9px] font-black uppercase leading-tight opacity-60">
                    PROXIMITY_DETECTION: ONLINE <br />
                    KERNEL_SYNC: STABLE <br />
                    DEPLOYMENT_NODES: ACTIVE
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Join the Revolution CTA */}
        <div className="mt-32 p-12 border-4 border-[#1D1616] text-center bg-white relative overflow-hidden group hover:shadow-[16px_16px_0_0_#1D1616] transition-all duration-500">
          <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1D1616 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <span className="text-[10px] font-black uppercase tracking-[1em] text-[#D84040] mb-4 block">TERMINAL_GATEWAY</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase italic text-[#1D1616] mb-8">Ready to join the <span className="text-[#D84040]">Revolution?</span></h2>
          <button
            onClick={() => navigate('/course-list')}
            className="px-12 py-4 bg-[#1D1616] text-white font-black uppercase tracking-widest text-sm transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#D84040] active:translate-y-0"
          >
            Initialize_Path
          </button>
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default About;
