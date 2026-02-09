import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "../../context/ToastContext";
import Footer from "../../components/student/Footer";
import { AppContext } from "../../context/AppContext";
import {
  CheckCircle,
  XCircle,
  Calendar,
  Award,
  BookOpen,
  ShieldCheck,
  ShieldAlert,
  ArrowLeft,
  Share2,
  ExternalLink,
  Terminal,
  Activity,
  Cpu
} from "lucide-react";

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
  }, [id, backendUrl]);

  // Redirection handler
  const handleBack = () => navigate(-1);

  // ❌ Invalid certificate
  if (certificate === false) {
    return (
      <>
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 selection:bg-red-500/10">
          <div className="bg-white rounded-[2.5rem] p-10 md:p-16 max-w-xl w-full text-center border border-gray-100 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-3xl rounded-full"></div>

            <div className="relative z-10 flex flex-col items-center gap-8">
              <div className="w-24 h-24 rounded-3xl bg-red-50 flex items-center justify-center text-red-500 animate-pulse border border-red-100 shadow-lg shadow-red-500/5">
                <ShieldAlert size={48} strokeWidth={1.5} />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-1 bg-red-500"></div>
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500 italic">Security_Breach</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter text-gray-800 uppercase leading-none">
                  Invalid<br />
                  <span className="text-red-500">Credential</span>
                </h1>
                <p className="text-gray-400 font-medium text-sm md:text-base leading-relaxed uppercase tracking-widest text-xs">
                  The requested operational archive (ID: {id}) does not exist in our secure registry.
                </p>
              </div>

              <div className="w-full h-px bg-gray-100 italic flex items-center justify-center">
                <span className="bg-white px-4 text-[9px] font-bold text-gray-300 uppercase tracking-[0.3em]">Protocol_Recovery</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full">
                <button
                  onClick={() => navigate('/')}
                  className="flex-1 py-5 bg-[#1D1616] text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-red-600 transition-all flex items-center justify-center gap-3"
                >
                  Emergency_Exit <ArrowLeft size={16} />
                </button>
                <a
                  href="mailto:hecademysupport@gmail.com"
                  className="flex-1 py-5 bg-gray-50 text-gray-400 border border-gray-100 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-gray-100 hover:text-gray-800 transition-all flex items-center justify-center gap-3"
                >
                  Contact_Hub
                </a>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // ⏳ Loading
  if (!certificate) {
    return (
      <div className="min-h-screen bg-[#1D1616] flex flex-col items-center justify-center p-6 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[#D84040]/10 via-transparent to-transparent"></div>
        <div className="relative z-10 flex flex-col items-center gap-8 animate-pulse">
          <div className="w-20 h-20 rounded-full border-4 border-[#D84040]/30 border-t-[#D84040] animate-spin"></div>
          <div className="text-center space-y-2">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[#D84040] italic">Scanning_Registry</p>
            <h2 className="text-2xl font-black italic uppercase tracking-tighter">Establishing_Link...</h2>
          </div>
        </div>
        <div className="absolute bottom-10 left-10 opacity-10">
          <Terminal size={300} strokeWidth={1} />
        </div>
      </div>
    );
  }

  // ✅ Valid certificate
  return (
    <div className="min-h-screen bg-[#F8FAFC] selection:bg-[#D84040]/10 selection:text-[#D84040]">

      {/* 🚀 Verification Header */}
      <div className="bg-[#1D1616] pt-20 pb-24 px-6 md:px-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-[#D84040]/10 to-transparent"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-[#D84040]/5 blur-[120px] rounded-full"></div>

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-1 bg-[#D84040]"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#D84040] italic">Verified_Operational_Archive</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter text-white uppercase leading-[0.85]">
              Credential<br />
              <span className="text-[#D84040]">Validated</span>
            </h1>
            <p className="text-gray-400 font-medium text-sm md:text-base uppercase tracking-widest max-w-md">
              Authenticity confirmed via Hecademy Neural Registry. Data Integrity: 100%
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="w-28 h-28 rounded-[2rem] bg-green-500 flex items-center justify-center text-white shadow-3xl shadow-green-500/20 rotate-3 group hover:rotate-0 transition-transform duration-500">
              <ShieldCheck size={56} strokeWidth={1.5} />
            </div>
            <span className="text-[10px] font-black text-green-500 uppercase tracking-widest italic">STATUS: SECURE</span>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 -mt-10 relative z-20 pb-20">

        <div className="space-y-6">
          {/* � Phase 1: Operational Nodes (Data Readout) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-[1.8rem] p-6 border border-gray-100 shadow-sm flex items-center gap-5 group hover:shadow-xl transition-all duration-500">
              <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-[#D84040] group-hover:bg-[#D84040] group-hover:text-white transition-all">
                <Award size={28} />
              </div>
              <div>
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">Recipient</span>
                <h3 className="text-lg font-black italic text-gray-800 uppercase tracking-tight">{certificate.userId?.name}</h3>
              </div>
            </div>

            <div className="bg-white rounded-[1.8rem] p-6 border border-gray-100 shadow-sm flex items-center gap-5 group hover:shadow-xl transition-all duration-500">
              <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-[#1D1616] group-hover:text-white transition-all">
                <BookOpen size={28} />
              </div>
              <div className="min-w-0">
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">Operational_Subject</span>
                <h3 className="text-lg font-black italic text-gray-800 uppercase tracking-tight truncate leading-tight">{certificate.courseId?.courseTitle}</h3>
              </div>
            </div>

            <div className="bg-white rounded-[1.8rem] p-6 border border-gray-100 shadow-sm flex items-center gap-5 group hover:shadow-xl transition-all duration-500">
              <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-amber-500 group-hover:text-white transition-all">
                <Calendar size={28} />
              </div>
              <div>
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">Timestamp</span>
                <h3 className="text-lg font-black italic text-gray-800 uppercase tracking-tight">{new Date(certificate.issueDate).toLocaleDateString()}</h3>
              </div>
            </div>
          </div>

          {/* 📦 Phase 2: Central Archive & Intelligence Synergy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

            {/* 🖼️ Archive Preview (Focal Point) */}
            <div className="lg:col-span-8 bg-white rounded-[2.5rem] p-4 md:p-8 border border-gray-100 shadow-xl relative group overflow-hidden">
              <div className="absolute top-8 left-8 flex items-center gap-3 z-10">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 opacity-50"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 opacity-20"></div>
                </div>
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest italic flex items-center gap-2">
                  Registry_Scan_Locked <ShieldCheck size={12} className="text-green-500" />
                </span>
              </div>

              <div className="mt-8 relative rounded-3xl overflow-hidden border-8 border-gray-50 bg-[#F1F5F9] shadow-inner group-hover:border-[#D84040]/5 transition-colors duration-700">
                {certificate.certificateUrl ? (
                  <img
                    src={certificate.certificateUrl}
                    alt="Operational Archive"
                    className="w-full h-auto object-contain hover:scale-105 transition-transform duration-1000"
                  />
                ) : (
                  <div className="aspect-video flex flex-col items-center justify-center gap-6 text-gray-300 py-32">
                    <Terminal size={64} strokeWidth={1} className="animate-pulse" />
                    <p className="text-[10px] font-black uppercase tracking-[0.4em]">Visual_Feed_Offline</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row justify-between items-center bg-gray-50/50 p-6 rounded-2xl border border-gray-100 gap-4">
                <div className="flex flex-col">
                  <span className="text-[7px] font-black text-gray-400 uppercase tracking-[0.3em] mb-1">Security_Signature_ID</span>
                  <span className="font-mono text-[9px] text-gray-400 break-all">{certificate.certificateId}</span>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="h-2 w-20 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-[100%] animate-pulse"></div>
                  </div>
                  <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">Integrity: Verified</span>
                </div>
              </div>
            </div>

            {/* 🚀 LinkedIn Synergy Module */}
            <div className="lg:col-span-4 space-y-6">
              {userData ? (
                <div className="bg-[#0077B5] rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-[#0077B5]/20 group h-full flex flex-col justify-between min-h-[440px]">
                  <div className="absolute right-[-40px] top-[-40px] opacity-10 group-hover:opacity-20 transition-opacity">
                    <Share2 size={250} strokeWidth={1} />
                  </div>

                  <div className="space-y-6 relative z-10">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-white text-[#0077B5] flex items-center justify-center shadow-xl shadow-black/10">
                      <ExternalLink size={32} strokeWidth={2.5} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-2xl font-black italic uppercase tracking-tighter leading-tight">Broadcast<br />Archive_Status</h4>
                      <p className="text-[10px] font-bold text-blue-100/70 uppercase tracking-wider leading-relaxed">
                        Permanently integrate this tactical validation with your professional network registry to enhance career trajectory.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 relative z-10">
                    <div className="h-px w-full bg-white/20"></div>
                    <a
                      href={`https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(certificate.courseId?.courseTitle || "Course Certificate")}&organizationName=${encodeURIComponent("Hecademy")}&issueMonth=${new Date(certificate.issueDate).getMonth() + 1}&issueYear=${new Date(certificate.issueDate).getFullYear()}&certId=${encodeURIComponent(certificate.certificateId)}&certUrl=${encodeURIComponent(window.location.origin + "/verify/" + certificate.certificateId)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-3 w-full py-5 bg-white text-[#0077B5] rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-2xl hover:bg-gray-50 transition-all active:scale-95"
                    >
                      Sync_Professional_Identity <Share2 size={16} />
                    </a>
                    <p className="text-center text-[8px] font-black text-blue-200/50 uppercase tracking-[0.2em]">Establishing link via secure-API</p>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-[2.5rem] p-10 border-2 border-dashed border-gray-100 flex flex-col items-center justify-center text-center gap-6 min-h-[300px] group">
                  <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-[#1D1616] group-hover:text-white transition-all duration-500">
                    <ShieldCheck size={32} strokeWidth={1} />
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Authentication_Required</p>
                    <h4 className="text-lg font-black italic text-gray-800 uppercase tracking-tight">Login to Share</h4>
                  </div>
                  <button
                    onClick={() => navigate('/')}
                    className="text-[9px] font-black text-[#D84040] uppercase tracking-[0.3em] hover:underline"
                  >
                    Establish_Connection_Protocol
                  </button>
                </div>
              )}

              <div className="bg-[#1D1616] rounded-[1.8rem] p-6 text-white/50 flex items-center gap-4 border border-white/5 italic">
                <Activity size={20} className="text-[#D84040]" />
                <p className="text-[9px] font-bold uppercase tracking-widest leading-normal">
                  Operational sequence finalized. Archive retrieval locked to recipient hardware.
                </p>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />

      <style>{`
          @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
          main { animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
          .shadow-3xl { shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
       `}</style>
    </div>
  );
};

export default VerifyCertificate;

