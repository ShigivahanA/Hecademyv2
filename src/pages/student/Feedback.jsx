import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "../../context/ToastContext";
import axios from "axios";
import { SendHorizontal, Loader2, MessageSquare, ShieldCheck, Database, Activity, ChevronLeft, Zap, Cpu, Terminal } from "lucide-react";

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
      toast.error("Please provide your feedback.");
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
        toast.success("Feedback Sent Successfully.");
        navigate(`/player/${courseId}`);
      } else {
        toast.error(data.message || "Failed to send feedback.");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen bg-[#B0E0E6]/10 flex flex-col items-center justify-center gap-8 px-6 text-center">
        <div className="w-16 h-16 border-[6px] border-[#B0E0E6]/20 border-t-[#4B87F8] rounded-full animate-spin"></div>
        <p className="text-[11px] font-black text-[#4B87F8] uppercase tracking-[0.6em] animate-pulse italic">Loading Feedback Form...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center p-6 md:p-12 relative overflow-hidden selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">
      {/* 🔮 Aesthetic Overlays */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#4B87F8 1px, transparent 1px), linear-gradient(90deg, #4B87F8 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
      <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-[#4B87F8]/5 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#FFD700]/5 blur-[100px] rounded-full -translate-x-1/3 translate-y-1/3"></div>

      <div className="w-full max-w-3xl relative z-10">

        {/* 📟 Header */}
        <div className="text-center mb-16 space-y-8">
          <div className="inline-flex items-center gap-4 px-6 py-3 bg-white border-2 border-[#4B87F8]/5 rounded-full shadow-sm">
            <Activity size={18} className="text-[#4B87F8] animate-pulse" />
            <span className="text-[10px] font-black text-[#4B87F8] uppercase tracking-[0.5em] italic">Feedback System Online</span>
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black italic text-[#4B87F8] uppercase tracking-tighter leading-[0.85] break-words">
            YOUR <br /><span className="text-[#FFD700]">THOUGHTS</span>
          </h1>
          <p className="text-[#4B87F8]/40 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] max-w-lg mx-auto italic leading-relaxed">
            Please share your feedback to help us improve your learning experience.
          </p>
        </div>

        <div className="bg-white border-4 border-[#4B87F8]/10 rounded-[4rem] p-10 md:p-16 shadow-[20px_20px_0_0_#B0E0E6] relative overflow-hidden group hover:border-[#4B87F8]/20 transition-all duration-700">
          {/* Aesthetic Scanline */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#4B87F8]/5 to-transparent w-full h-[20%] animate-scan pointer-events-none opacity-20"></div>

          <form onSubmit={handleSubmit} className="space-y-12 relative z-10">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-6 border-b-2 border-[#4B87F8]/5 pb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-1 bg-[#FFD700] rounded-full"></div>
                  <span className="text-[10px] font-black text-[#4B87F8] uppercase tracking-[0.4em] italic leading-none">Feedback Box</span>
                </div>
                <div className="flex items-center gap-3 opacity-20 hidden sm:flex">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1.5 h-6 bg-[#4B87F8]" style={{ opacity: 1 - (i * 0.2) }}></div>
                  ))}
                </div>
              </div>

              <div className="relative group">
                <textarea
                  rows="6"
                  placeholder="Tell us what you think..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-[#B0E0E6]/5 border-2 border-[#4B87F8]/5 rounded-[2.5rem] px-10 py-10 text-[#4B87F8] text-base md:text-lg font-black placeholder:text-[#4B87F8]/20 outline-none focus:border-[#4B87F8] focus:bg-white transition-all resize-none italic tracking-tight"
                ></textarea>
                <div className="absolute bottom-10 right-10 text-[10px] font-black text-[#4B87F8]/10 uppercase tracking-[0.4em] group-focus-within:text-[#4B87F8]/40 transition-colors hidden sm:block italic">
                  Typing...
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <button
                type="button"
                onClick={() => navigate(`/player/${courseId}`)}
                className="flex-1 px-10 py-6 rounded-[2rem] border-2 border-[#4B87F8]/5 text-[#4B87F8]/40 font-black text-[11px] uppercase tracking-[0.4em] hover:bg-[#B0E0E6]/10 hover:text-[#4B87F8] transition-all flex items-center justify-center gap-4 group active:scale-95 italic"
              >
                <ChevronLeft size={20} className="group-hover:-translate-x-2 transition-transform" />
                Go Back
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="flex-[1.5] bg-[#4B87F8] text-white py-6 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.4em] hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all shadow-[15px_15px_0_0_#B0E0E6] hover:shadow-none hover:translate-x-1 hover:translate-y-1 flex items-center justify-center gap-5 group disabled:opacity-50 active:scale-95 overflow-hidden relative border-2 border-[#4B87F8] italic"
              >
                <div className="relative z-10 flex items-center gap-4">
                  {submitting ? (
                    <>
                      <Loader2 className="animate-spin" size={22} />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Zap size={22} className="group-hover:scale-125 transition-transform" />
                      Send Feedback
                    </>
                  )}
                </div>
                <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
              </button>
            </div>
          </form>
        </div>

        {/* 📟 Footer Status */}
        <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black text-[#4B87F8]/30 uppercase tracking-[0.4em] italic">
          <div className="flex items-center gap-4 py-3 px-8 bg-[#B0E0E6]/10 rounded-2xl border-2 border-[#4B87F8]/5">
            <ShieldCheck size={16} className="text-[#4B87F8]" />
            <span>Connection Secure</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Cpu size={16} />
              <span>System: Hecademy_Core</span>
            </div>
            <div className="hidden md:block w-2.5 h-[2px] bg-[#4B87F8]/20"></div>
            <div className="flex items-center gap-3">
              <Terminal size={16} />
              <span>Status: Online</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan { from { transform: translateY(-100%); } to { transform: translateY(400%); } }
        .animate-scan { animation: scan 8s linear infinite; }
      `}</style>
    </div>
  );
};

export default Feedback;
