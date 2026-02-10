import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "../../context/ToastContext";
import Footer from "../../components/student/Footer";
import Navbar from "../../components/student/Navbar";
import { AppContext } from "../../context/AppContext";
import {
  ShieldCheck,
  ShieldAlert,
  ArrowLeft,
  Share2,
  ExternalLink,
  Award,
  BookOpen,
  Calendar,
  Terminal,
  Activity,
  Cpu,
  Download,
  CheckCircle,
  Clock,
  LayoutGrid,
  Zap,
  Globe
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const VerifyCertificate = () => {
  const { id } = useParams();
  const { backendUrl, userData, navigate } = useContext(AppContext);
  const [certificate, setCertificate] = useState(null);

  useEffect(() => {
    const fetchCertificate = async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/certificates/verify/${id}`
        );
        if (data.success) {
          setCertificate(data.certificate);
        } else {
          setCertificate(false);
        }
      } catch (error) {
        setCertificate(false);
      }
    };
    fetchCertificate();
    window.scrollTo(0, 0);
  }, [id, backendUrl]);

  // Loading Screen
  if (certificate === null) {
    return (
      <div className="min-h-screen bg-[#B0E0E6]/10 flex flex-col items-center justify-center p-6 selection:bg-[#4B87F8]/10 overflow-hidden relative text-center">
        <div className="relative z-10 space-y-8 animate-pulse">
          <div className="w-16 h-16 rounded-2xl border-4 border-[#4B87F8]/10 border-t-[#4B87F8] animate-spin mx-auto"></div>
          <div className="space-y-2">
            <p className="text-[9px] font-black uppercase tracking-[0.4em] text-[#4B87F8] italic">Establishing Sync</p>
            <h2 className="text-2xl font-black italic uppercase tracking-tighter text-[#1D1616]">Scanning Record...</h2>
          </div>
        </div>
      </div>
    );
  }

  // Invalid Certificate
  if (certificate === false) {
    return (
      <>
        <div className="min-h-screen bg-[#B0E0E6]/10 flex flex-col selection:bg-[#4B87F8]/10 items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[2.5rem] p-10 max-w-lg w-full text-center border-[6px] border-[#4B87F8]/5 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#4B87F8]/5 blur-[80px] rounded-full"></div>
            <div className="relative z-10 space-y-8">
              <div className="w-16 h-16 rounded-2xl bg-[#B0E0E6]/10 flex items-center justify-center text-[#4B87F8] mx-auto shadow-sm">
                <ShieldAlert size={32} />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-4">
                  <div className="w-8 h-1 bg-[#FFD700] rounded-full"></div>
                  <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#4B87F8] italic">Check Failed</span>
                </div>
                <h1 className="text-4xl font-black italic tracking-tighter text-[#1D1616] uppercase leading-none">
                  Not<br /><span className="text-[#4B87F8]">Found</span>
                </h1>
                <p className="text-sm font-bold text-[#1D1616]/40 uppercase italic px-4">
                  We couldn't find a certificate with this ID. Please check it and try again.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <button
                  onClick={() => navigate('/')}
                  className="w-full py-5 bg-[#1D1616] text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[9px] hover:bg-[#4B87F8] transition-all flex items-center justify-center gap-3 active:scale-95 shadow-lg"
                >
                  Go to Home <ArrowLeft size={14} />
                </button>
                <div className="py-4 border-2 border-[#4B87F8]/10 text-[#4B87F8] rounded-2xl font-black uppercase tracking-[0.3em] text-[8px] italic">
                  Error: 404_VAL
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        <Footer />
      </>
    );
  }

  // Valid Certificate
  return (
    <div className="min-h-screen bg-[#B0E0E6]/10 selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">

      {/* 🏔️ COMPACT HERO */}
      <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden bg-white/50 backdrop-blur-sm">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-[#4B87F8]/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 bg-white px-3.5 py-1.5 border border-[#4B87F8]/10 rounded-xl shadow-sm text-green-500">
              <CheckCircle size={14} />
              <span className="text-[9px] font-black uppercase tracking-[0.3em] italic">Authenticity Verified</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase italic tracking-tighter leading-[0.9] text-[#1D1616]">
              CREDENTIAL <span className="text-[#4B87F8]">VALIDATED</span>
            </h1>

            <p className="text-sm md:text-lg font-bold text-[#1D1616]/40 uppercase tracking-widest italic max-w-2xl mx-auto">
              Confirmed via Secure Registry. Record integrity synchronized.
            </p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center gap-3"
          >
            <div className="w-16 h-16 rounded-2xl bg-green-500 flex items-center justify-center text-white shadow-xl shadow-green-500/10 rotate-3 transition-transform">
              <ShieldCheck size={32} />
            </div>
            <span className="text-[9px] font-black text-green-500 uppercase tracking-[0.3em] italic opacity-60">Live Record</span>
          </motion.div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

        {/* Left Column */}
        <div className="lg:col-span-8 space-y-10">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { label: 'Recipient', value: certificate.userId?.name, icon: <Award size={18} />, color: 'text-[#4B87F8]' },
              { label: 'Specialty', value: certificate.courseId?.courseTitle, icon: <BookOpen size={18} />, color: 'text-[#4B87F8]' },
              { label: 'Issued_On', value: new Date(certificate.issueDate).toLocaleDateString(), icon: <Calendar size={18} />, color: 'text-[#FFD700]' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl p-6 border border-[#4B87F8]/5 shadow-sm flex items-center gap-5 group hover:border-[#4B87F8]/20 transition-all"
              >
                <div className={`w-12 h-12 rounded-xl bg-[#B0E0E6]/10 flex items-center justify-center ${stat.color} group-hover:bg-[#4B87F8] group-hover:text-white transition-all`}>
                  {stat.icon}
                </div>
                <div className="min-w-0">
                  <span className="text-[8px] font-black text-[#4B87F8]/40 uppercase tracking-widest italic block mb-0.5">{stat.label}</span>
                  <h3 className="text-xs font-black italic text-[#1D1616] uppercase tracking-tight truncate">{stat.value}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-[2.5rem] border-2 border-[#4B87F8]/10 shadow-lg p-6 relative group overflow-hidden"
          >
            <div className="absolute top-6 left-6 flex items-center gap-2 z-10 opacity-40">
              <div className="w-1 h-1 rounded-full bg-green-500 animate-ping"></div>
              <span className="text-[8px] font-black text-[#4B87F8] uppercase tracking-widest italic">Secure View</span>
            </div>

            <div className="mt-8 relative rounded-2xl overflow-hidden border-4 border-slate-50 shadow-inner">
              {certificate.certificateUrl ? (
                <img src={certificate.certificateUrl} className="w-full h-auto object-contain" alt="Certificate" />
              ) : (
                <div className="aspect-video flex flex-col items-center justify-center gap-6 text-[#4B87F8]/10 py-20">
                  <Terminal size={48} />
                  <p className="text-[9px] font-black uppercase tracking-widest">Digital Copy Missing</p>
                </div>
              )}
            </div>

            <div className="mt-6 p-6 bg-[#B0E0E6]/5 rounded-2xl border border-[#4B87F8]/5">
              <span className="text-[7px] font-black text-[#4B87F8]/40 uppercase tracking-widest block mb-1">Global ID Protocol</span>
              <p className="font-mono text-[9px] text-[#4B87F8] break-all opacity-60 truncate">{certificate.certificateId}</p>
            </div>
          </motion.div>
        </div>

        {/* Right Column (Sticky) */}
        <div className="lg:col-span-4 relative">
          <div className="sticky top-24 space-y-8">

            <div className="bg-[#1D1616] rounded-3xl p-10 border-4 border-white shadow-xl relative overflow-hidden group">
              <div className="relative z-10 space-y-8">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white group-hover:bg-[#FFD700] group-hover:text-[#1D1616] transition-colors">
                  <Share2 size={24} />
                </div>

                <div className="space-y-3">
                  <h2 className="text-2xl font-black italic uppercase text-white tracking-tighter leading-none">Share<br /><span className="text-[#4B87F8]">Success</span></h2>
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest leading-relaxed italic">Broadcast achievement to your professional hubs.</p>
                </div>

                <a
                  href={`https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(certificate.courseId?.courseTitle || "Professional Certificate")}&organizationName=${encodeURIComponent("Hecademy")}&issueMonth=${new Date(certificate.issueDate).getMonth() + 1}&issueYear=${new Date(certificate.issueDate).getFullYear()}&certId=${encodeURIComponent(certificate.certificateId)}&certUrl=${encodeURIComponent(window.location.host + "/verify/" + certificate.certificateId)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-5 bg-white text-[#1D1616] rounded-2xl font-black uppercase tracking-widest text-[9px] flex items-center justify-center gap-3 hover:bg-[#4B87F8] hover:text-white transition-all shadow-lg active:scale-95"
                >
                  Sync to LinkedIn <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="p-8 bg-white rounded-3xl border border-[#4B87F8]/10 space-y-6 shadow-sm">
              <span className="text-[8px] font-black uppercase tracking-widest text-[#4B87F8]/40 italic block border-b border-[#4B87F8]/5 pb-3">Validation Protocol</span>
              <div className="space-y-4">
                {[
                  { icon: <ShieldCheck size={14} />, label: "Permanent Record" },
                  { icon: <Zap size={14} />, label: "Real-time Verified" },
                  { icon: <Globe size={14} />, label: "Global Synchronized" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group/item">
                    <div className="w-8 h-8 rounded-lg bg-[#B0E0E6]/10 flex items-center justify-center text-[#4B87F8] group-hover/item:bg-[#4B87F8] group-hover/item:text-white transition-all shadow-sm">
                      {item.icon}
                    </div>
                    <span className="text-[9px] font-black uppercase text-[#1D1616]/50 italic tracking-widest">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default VerifyCertificate;
