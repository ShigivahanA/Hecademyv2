import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import { toast } from "../../context/ToastContext";
import {
  Eye,
  EyeOff,
  Loader2,
  Star,
  Activity,
  ShieldCheck,
  Zap,
  MessageSquare,
  Cpu,
  Archive,
  Layers,
  Terminal,
  Calendar,
  User,
  Quote
} from "lucide-react";
import { assets } from "../../assets/assets";
import { motion, AnimatePresence } from "framer-motion";

const ManageFeedback = () => {
  const { backendUrl, getToken } = useContext(AppContext);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all feedbacks for educator’s courses
  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const token = await getToken();
      const { data } = await axios.get(`${backendUrl}/api/feedback/educator`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.success) {
        setFeedbacks(data.feedback || []);
      } else toast.error(data.message);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load feedback");
    } finally {
      setLoading(false);
    }
  };

  // Toggle hide/unhide
  const toggleVisibility = async (feedbackId) => {
    try {
      const token = await getToken();
      const { data } = await axios.put(
        `${backendUrl}/api/feedback/educator/toggle/${feedbackId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (data.success) {
        toast.success(data.message);
        setFeedbacks((prev) =>
          prev.map((f) =>
            f._id === feedbackId ? { ...f, hidden: !f.hidden } : f
          )
        );
      } else toast.error(data.message);
    } catch (err) {
      toast.error("Update failed");
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  if (loading)
    return (
      <div className='min-h-screen flex items-center justify-center bg-[#B0E0E6]/10'>
        <div className='flex flex-col items-center gap-4'>
          <div className="w-12 h-12 border-4 border-[#4B87F8]/10 border-t-[#4B87F8] rounded-full animate-spin"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/40 italic">Loading feedback...</span>
        </div>
      </div>
    );

  return (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 max-w-7xl mx-auto space-y-8 md:space-y-12 bg-white'>

      {/* 🚀 Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#4B87F8]/10 border border-[#4B87F8]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Review List</span>
          </div>
          <div className="h-px flex-1 bg-[#4B87F8]/5"></div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-4 md:gap-6">
            <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#4B87F8] industrial-title">
              ORGANIZE <span className="text-[#FFD700]">REVIEWS</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[9px] font-black uppercase tracking-widest text-green-600 truncate">Live Monitoring</span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#4B87F8]/30 whitespace-nowrap">Total Feedback: {feedbacks.length.toString().padStart(2, '0')}</span>
          </div>
        </div>
      </header>

      {/* Review List */}
      {feedbacks.length === 0 ? (
        <div className="p-24 text-center space-y-4 border-4 border-[#B0E0E6]/20 rounded-[3rem] bg-white">
          <MessageSquare size={40} className="mx-auto text-[#4B87F8]/10 animate-pulse" />
          <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[#4B87F8]/20 italic">No feedback received yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {feedbacks.map((f, i) => (
            <motion.div
              key={f._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`group relative flex flex-col bg-white border-4 border-[#B0E0E6]/20 p-6 md:p-8 rounded-[2.5rem] md:rounded-[3rem] shadow-sm hover:shadow-xl hover:shadow-[#4B87F8]/5 transition-all duration-500 overflow-hidden ${f.hidden ? "bg-[#B0E0E6]/5 grayscale border-[#4B87F8]/10" : ""
                }`}
            >
              {/* Overlay for Hidden State */}
              <AnimatePresence>
                {f.hidden && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-white/40 backdrop-blur-[2px] z-20 pointer-events-none flex items-center justify-center"
                  >
                    <div className="px-4 py-2 bg-[#4B87F8]/80 rounded-full border border-white/10">
                      <span className="text-[8px] font-black uppercase tracking-[0.4em] text-white">Feedback Hidden</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Header: User Profile */}
              <div className="relative z-10 flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#FFD700]/10 blur-xl rounded-full"></div>
                    <img
                      src={f.user?.imageUrl || assets.profile_icon}
                      alt={f.user?.name || "User"}
                      className="relative w-12 h-12 rounded-[1.2rem] object-cover border-2 border-[#4B87F8]/10"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-[#4B87F8] tracking-tight">{f.user?.name || "Unknown Student"}</span>
                    <div className="flex items-center gap-1.5 opacity-30">
                      <Calendar size={10} className="text-[#4B87F8]" />
                      <span className="text-[8px] font-black uppercase tracking-widest text-[#4B87F8]">{new Date(f.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => toggleVisibility(f._id)}
                  className={`p-3 rounded-2xl transition-all z-30 ${f.hidden ? 'bg-[#4B87F8]/10 text-[#4B87F8]/60 hover:bg-[#4B87F8]/20' : 'bg-[#B0E0E6]/20 text-[#4B87F8] hover:bg-[#FFD700] hover:text-[#4B87F8]'}`}
                >
                  {f.hidden ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Course Identity */}
              <div className="relative z-10 mb-6 group-hover:translate-x-1 transition-transform duration-500">
                <div className="flex items-center gap-2 mb-1">
                  <Archive size={12} className="text-[#FFD700]" />
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#FFD700]">COURSE</span>
                </div>
                <h3 className="text-sm font-black italic uppercase tracking-tight text-[#4B87F8] line-clamp-1">
                  {f.courseTitle || "Untitled Course"}
                </h3>
              </div>

              {/* Review Content */}
              <div className="relative z-10 flex-1 space-y-4">
                <div className="relative">
                  <Quote className="absolute -top-4 -left-4 w-12 h-12 text-[#4B87F8]/[0.05] rotate-12" />
                  <p className="relative text-sm font-medium text-[#4B87F8]/70 leading-relaxed italic line-clamp-4">
                    "{f.feedback}"
                  </p>
                </div>
              </div>

              {/* Footer: Scores */}
              <div className="relative z-10 pt-8 mt-auto border-t border-[#4B87F8]/5 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      size={14}
                      className={idx < f.rating ? "fill-[#FFD700] text-[#FFD700] drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]" : "text-[#4B87F8]/10"}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#4B87F8]/20">RATING:</span>
                  <span className="text-[11px] font-black text-[#4B87F8]">{f.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Background Accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,#B0E0E633,transparent)] rounded-full"></div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Style Overlays */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(75, 135, 248, 0.1); border-radius: 99px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 215, 0, 0.2); }
      `}</style>
    </div>
  );
};

export default ManageFeedback;
