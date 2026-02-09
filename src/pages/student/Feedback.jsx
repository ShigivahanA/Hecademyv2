import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "../../context/ToastContext";
import axios from "axios";
import { SendHorizontal, Loader2, MessageSquare, ShieldCheck, Database, Activity, ChevronLeft, Zap } from "lucide-react";

const Feedback = () => {
  const { getToken, backendUrl } = useContext(AppContext);
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkFeedbackStatus = async () => {
      try {
        const token = await getToken();
        const { data } = await axios.get(
          `${backendUrl}/api/user/check-feedback/${courseId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (data.alreadySubmitted) {
          navigate(`/player/${courseId}`);
        } else {
          setLoading(false);
        }
      } catch (err) {
        toast.error("Error checking feedback status");
        navigate(`/player/${courseId}`);
      }
    };
    checkFeedbackStatus();
  }, [courseId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error("Please provide operational input.");
      return;
    }

    try {
      setSubmitting(true);
      const token = await getToken();
      const { data } = await axios.post(
        `${backendUrl}/api/user/feedback`,
        { courseId, feedback: comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success("Transmission Received.");
        navigate(`/player/${courseId}`);
      } else {
        toast.error(data.message || "Transmission Failure.");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen bg-[#F5F5F7] flex flex-col items-center justify-center gap-6 px-4 text-center">
        <div className="w-16 h-16 border-2 border-[#D84040]/10 border-t-[#D84040] rounded-full animate-spin"></div>
        <p className="text-[10px] font-black text-[#D84040] uppercase tracking-[0.5em] animate-pulse">Initializing_Terminal...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex flex-col justify-center items-center p-4 sm:p-6 md:p-12 relative overflow-hidden">
      {/* 🔮 Background HUD Elements (Recalibrated for Light Mode) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#D84040]/5 blur-[100px] md:blur-[180px] rounded-full translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-[#1D1616]/5 blur-[80px] md:blur-[150px] rounded-full -translate-x-1/3 translate-y-1/3"></div>

      <div className="w-full max-w-2xl relative z-10">

        {/* 📟 Tactical Header */}
        <div className="text-center mb-10 md:mb-16 space-y-4 md:space-y-6">
          <div className="inline-flex items-center gap-3 px-4 md:px-6 py-2 bg-white border border-black/5 rounded-full shadow-sm">
            <Activity size={14} className="text-[#D84040] animate-pulse" />
            <span className="text-[9px] md:text-[10px] font-black text-[#1D1616]/40 uppercase tracking-[0.3em] md:tracking-[0.5em]">Review_Protocol_Active</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black italic text-[#1D1616] uppercase tracking-tighter leading-[0.9] break-words">
            Operational_<span className="text-[#D84040]">Review</span>
          </h1>
          <p className="text-black/30 text-[9px] md:text-[11px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] max-w-xs md:max-w-md mx-auto italic leading-relaxed">
            Nodal performance diagnostics. Submit operational feedback to optimize the next sequence.
          </p>
        </div>

        <div className="bg-white border border-black/5 rounded-[2.5rem] md:rounded-[4rem] p-6 md:p-14 shadow-[0_30px_70px_rgba(0,0,0,0.04)] relative overflow-hidden group">
          {/* Scanline Effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D84040]/5 to-transparent w-full h-[15%] animate-scan pointer-events-none opacity-20"></div>

          <form onSubmit={handleSubmit} className="space-y-8 md:space-y-12 relative z-10">
            <div className="space-y-4 md:space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 md:w-10 h-1 bg-[#D84040]"></div>
                  <span className="text-[9px] md:text-[11px] font-black text-[#1D1616]/40 uppercase tracking-widest italic">Data_Input_Buffer</span>
                </div>
                <div className="flex items-center gap-2 opacity-30">
                  <Database size={12} className="text-[#1D1616]" />
                  <span className="text-[8px] md:text-[10px] font-mono text-[#1D1616] uppercase tracking-widest">SECURE_LINK</span>
                </div>
              </div>

              <div className="relative group">
                <textarea
                  rows="6"
                  placeholder="DEPLOY OPERATIONAL FEEDBACK HERE..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-[#F5F5F7] border border-black/5 rounded-[1.5rem] md:rounded-[2rem] px-6 md:px-8 py-6 md:py-8 text-[#1D1616] text-sm md:text-base font-medium placeholder:text-black/10 outline-none focus:border-[#D84040]/30 focus:bg-white focus:shadow-xl focus:shadow-[#D84040]/5 transition-all resize-none custom-scrollbar"
                ></textarea>
                <div className="absolute bottom-6 right-8 text-[8px] md:text-[10px] font-mono text-black/5 uppercase tracking-[0.3em] group-focus-within:text-[#D84040]/20 transition-colors hidden sm:block">
                  0x8F_LOG_SYSTEM
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <button
                type="button"
                onClick={() => navigate(`/player/${courseId}`)}
                className="flex-1 px-8 py-5 md:py-6 rounded-2xl md:rounded-[2rem] border border-black/5 text-[#1D1616]/60 font-black text-[10px] md:text-[11px] uppercase tracking-[0.3em] hover:bg-[#F5F5F7] hover:text-[#1D1616] transition-all flex items-center justify-center gap-3 group active:scale-95"
              >
                <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Abort_Input
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="flex-[1.5] bg-[#D84040] text-white py-5 md:py-6 rounded-2xl md:rounded-[2rem] font-black text-[10px] md:text-[11px] uppercase tracking-[0.3em] hover:bg-black transition-all shadow-xl shadow-[#D84040]/10 flex items-center justify-center gap-4 group disabled:opacity-50 active:scale-95 overflow-hidden relative"
              >
                <div className="relative z-10 flex items-center gap-3">
                  {submitting ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Syncing_Nodes...
                    </>
                  ) : (
                    <>
                      <Zap size={18} className="group-hover:scale-125 transition-transform" />
                      Commit_Transmission
                    </>
                  )}
                </div>
                <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
              </button>
            </div>
          </form>
        </div>

        {/* 📟 Tactical Footer */}
        <div className="mt-10 md:mt-16 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] md:text-[11px] font-black text-black/20 uppercase tracking-[0.2em] md:tracking-[0.4em] italic opacity-80">
          <div className="flex items-center gap-3">
            <ShieldCheck size={14} className="text-[#D84040]" />
            <span>Diagnostic_Encrypted</span>
          </div>
          <div className="flex items-center gap-4">
            <span>PROTOCOL: REVIEW_BETA</span>
            <div className="hidden md:block w-1 h-1 rounded-full bg-black/10"></div>
            <span>V.01_SECURE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;


