import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import { toast } from "../../context/ToastContext";
import {
  ChevronDown,
  ChevronUp,
  Send,
  RefreshCw,
  PlayCircle,
  MessageSquare,
  Activity,
  Terminal,
  ShieldCheck,
  Zap,
  Cpu,
  Archive,
  Layers,
  Clock,
  Unlock,
  Lock,
  ArrowRight,
  User
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const StudentQuestions = () => {
  const { backendUrl, getToken } = useContext(AppContext);
  const [groupedDiscussions, setGroupedDiscussions] = useState([]);
  const [replyInputs, setReplyInputs] = useState({});
  const [expandedCourse, setExpandedCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all lecture-level discussions only
  const fetchAllQuestions = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get(
        `${backendUrl}/api/discussion/educator/all`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (data.success) {
        // Filter out course-level (lectureId missing)
        const lectureDiscussions = data.discussions.filter(
          (disc) => !!disc.lectureId
        );

        // Group by courseId
        const grouped = lectureDiscussions.reduce((acc, disc) => {
          const courseId = disc.courseId?._id || "unknown";
          if (!acc[courseId]) {
            acc[courseId] = {
              courseId: disc.courseId,
              items: [],
            };
          }
          acc[courseId].items.push(disc);
          return acc;
        }, {});
        setGroupedDiscussions(Object.values(grouped));
      }
    } catch (error) {
      toast.error("Connection error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllQuestions();
    const interval = setInterval(fetchAllQuestions, 7000);
    return () => clearInterval(interval);
  }, []);

  // ✅ Handle reply input
  const handleReplyChange = (threadId, value) =>
    setReplyInputs((prev) => ({ ...prev, [threadId]: value }));

  // ✅ Send educator reply
  const handleSendReply = async (courseId, lectureId, questionId) => {
    const message = replyInputs[questionId];
    if (!message?.trim()) return;

    try {
      const token = await getToken();
      const { data } = await axios.post(
        `${backendUrl}/api/discussion/reply`,
        { courseId, lectureId, questionId, message },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success("Reply sent successfully");
        setReplyInputs((prev) => ({ ...prev, [questionId]: "" }));
        fetchAllQuestions();
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ✅ Loading UI
  if (loading)
    return (
      <div className='min-h-screen flex items-center justify-center bg-[#B0E0E6]/10'>
        <div className='flex flex-col items-center gap-4'>
          <div className="w-12 h-12 border-4 border-[#4B87F8]/10 border-t-[#4B87F8] rounded-full animate-spin"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/40 italic">Loading questions...</span>
        </div>
      </div>
    );

  return (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 max-w-7xl mx-auto space-y-8 md:space-y-12 bg-white'>

      {/* 🚀 Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#4B87F8]/10 border border-[#4B87F8]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Help Desk</span>
          </div>
          <div className="h-px flex-1 bg-[#4B87F8]/5"></div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-4 md:gap-6">
            <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#4B87F8] industrial-title">
              STUDENT <span className="text-[#FFD700]">QUESTIONS</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={fetchAllQuestions}
              className="group flex-1 md:flex-none flex items-center justify-center gap-3 px-6 py-2.5 bg-[#4B87F8] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all shadow-lg hover:shadow-[#B0E0E6]/20"
            >
              <RefreshCw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
              Refresh
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[9px] font-black uppercase tracking-widest text-green-600 font-bold">Official View</span>
            </div>
          </div>
        </div>
      </header>

      {/* Message List */}
      {groupedDiscussions.length === 0 ? (
        <div className="p-12 md:p-24 text-center space-y-4 border-4 border-[#B0E0E6]/20 rounded-[3rem] bg-white">
          <MessageSquare size={40} className="mx-auto text-[#4B87F8]/10 animate-pulse" />
          <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[#4B87F8]/20 italic">No questions asked yet</p>
        </div>
      ) : (
        <div className="space-y-6 md:space-y-8">
          {groupedDiscussions.map((group, index) => {
            const isExpanded = expandedCourse === index;
            const courseTitle = group.courseId?.courseTitle || "General Module";
            const totalThreads = group.items.reduce((sum, d) => sum + (d.threads?.length || 0), 0);

            return (
              <div key={index} className="group overflow-hidden rounded-[2.5rem] md:rounded-[3.5rem] border-4 border-[#B0E0E6]/20 bg-white transition-all duration-500 hover:shadow-xl hover:shadow-[#4B87F8]/5">
                {/* Course Block Header */}
                <div
                  className={`flex justify-between items-center p-6 md:p-10 cursor-pointer transition-all ${isExpanded ? 'bg-[#4B87F8] text-white' : 'hover:bg-[#B0E0E6]/5'}`}
                  onClick={() => setExpandedCourse(isExpanded ? null : index)}
                >
                  <div className="flex items-center gap-4 md:gap-8 min-w-0">
                    <div className={`p-4 md:p-5 rounded-2xl md:rounded-[1.5rem] shrink-0 ${isExpanded ? 'bg-[#FFD700] shadow-lg' : 'bg-[#B0E0E6]/20'} transition-all`}>
                      <Archive size={20} className={isExpanded ? 'text-[#4B87F8]' : 'text-[#4B87F8]/40'} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <h2 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter truncate md:max-w-xl">
                        {courseTitle}
                      </h2>
                      <span className={`text-[8px] md:text-[9px] font-black uppercase tracking-widest truncate ${isExpanded ? 'text-white/40' : 'text-[#4B87F8]/20'}`}>
                        ID: {group.courseId?._id?.slice(-8).toUpperCase() || "NULL"} • {totalThreads} Questions
                      </span>
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp size={24} className="text-[#FFD700] shrink-0" /> : <ChevronDown size={24} className="text-[#4B87F8]/20 shrink-0" />}
                </div>

                {/* Question List Expanded */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-[#B0E0E6]/5"
                    >
                      <div className="p-4 md:p-10 space-y-6 md:space-y-10">
                        {group.items.map((disc, dIndex) => (
                          <div key={dIndex} className="space-y-6">
                            {disc.threads.map((thread, i) => {
                              const resolved = thread.status?.toLowerCase() === "resolved";

                              return (
                                <div key={i} className="relative bg-white border-2 border-[#4B87F8]/5 rounded-[2.5rem] p-6 md:p-10 space-y-8 shadow-sm hover:shadow-lg transition-all duration-500">
                                  {/* Thread Header */}
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="flex flex-wrap items-center gap-3">
                                      <div className="px-4 py-1.5 bg-[#4B87F8]/5 border border-[#4B87F8]/10 rounded-xl">
                                        <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-[#4B87F8] line-clamp-1">
                                          {group.courseId?.courseContent?.flatMap(ch => ch.chapterContent).find(lec => lec.lectureId === disc.lectureId)?.lectureTitle.toUpperCase() || "GENERAL DISCUSSION"}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1.5 px-3 py-1 bg-[#B0E0E6]/10 rounded-xl whitespace-nowrap">
                                        <Clock size={12} className="text-[#4B87F8]/30" />
                                        <span className="text-[8px] font-black uppercase tracking-widest text-[#4B87F8]/30">
                                          {new Date(thread.parentMessage.createdAt).toLocaleDateString()}
                                        </span>
                                      </div>
                                    </div>

                                    <div className={`flex items-center w-fit gap-2 px-4 py-1.5 rounded-full border-2 ${resolved ? 'bg-green-500/10 border-green-500/20 text-green-600' : 'bg-[#FFD700]/10 border-[#FFD700]/20 text-[#4B87F8]'}`}>
                                      <div className={`w-1.5 h-1.5 rounded-full ${resolved ? 'bg-green-500' : 'bg-[#FFD700] animate-pulse'}`}></div>
                                      <span className="text-[9px] font-black uppercase tracking-widest whitespace-nowrap font-bold">{resolved ? "Resolved" : "Awaiting Help"}</span>
                                    </div>
                                  </div>

                                  {/* Student Question */}
                                  <div className="flex items-start gap-5 md:gap-8">
                                    <div className="relative shrink-0">
                                      <div className="absolute inset-0 bg-[#FFD700]/20 blur-xl rounded-full"></div>
                                      <img
                                        src={thread.parentMessage.imageUrl || "/default-avatar.png"}
                                        alt={thread.parentMessage.name}
                                        className="relative w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-[1.5rem] object-cover border-2 border-white shadow-md"
                                      />
                                    </div>
                                    <div className="flex-1 min-w-0 space-y-2 md:space-y-4">
                                      <div className="flex flex-col">
                                        <span className="text-base md:text-lg font-black text-[#4B87F8] tracking-tight truncate">{thread.parentMessage.name}</span>
                                        <span className="text-[9px] font-black text-[#4B87F8]/20 uppercase tracking-[0.2em] italic">Student Origin</span>
                                      </div>
                                      <p className="text-sm md:text-base font-medium text-[#4B87F8]/70 leading-relaxed italic border-l-4 border-[#FFD700]/30 pl-6 py-2">
                                        "{thread.parentMessage.message}"
                                      </p>
                                    </div>
                                  </div>

                                  {/* Help History */}
                                  <div className="pl-6 md:pl-20 space-y-6 border-l-2 border-[#4B87F8]/10">
                                    {thread.replies?.length > 0 ? (
                                      thread.replies.map((reply, rIndex) => {
                                        const isStaff = reply.isEducator;
                                        return (
                                          <div key={rIndex} className={`group/reply relative p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] transition-all shadow-sm ${isStaff ? 'bg-[#4B87F8] text-white shadow-[#B0E0E6]/20' : 'bg-[#B0E0E6]/10 text-[#4B87F8]/60'}`}>
                                            <div className="flex items-start gap-4 md:gap-5">
                                              <img
                                                src={reply.imageUrl || "/default-avatar.png"}
                                                alt={reply.name}
                                                className={`w-8 h-8 md:w-10 md:h-10 rounded-xl border-2 shrink-0 ${isStaff ? 'border-white/20' : 'border-[#4B87F8]/5'}`}
                                              />
                                              <div className="min-w-0 space-y-1.5 flex-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                  <span className={`text-[11px] md:text-xs font-black uppercase tracking-tight truncate ${isStaff ? 'text-white' : 'text-[#4B87F8]'}`}>{reply.name}</span>
                                                  {isStaff && (
                                                    <div className="px-2 py-0.5 bg-[#FFD700] rounded-md text-[8px] font-black uppercase tracking-widest text-[#4B87F8] whitespace-nowrap shadow-sm border border-white/20">
                                                      Teacher
                                                    </div>
                                                  )}
                                                </div>
                                                <p className="text-xs md:text-sm font-medium leading-relaxed opacity-90">{reply.message}</p>
                                                <span className="block text-[8px] font-bold uppercase tracking-widest opacity-30 pt-2 italic">
                                                  {new Date(reply.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                        );
                                      })
                                    ) : (
                                      <div className="flex items-center gap-3 py-6">
                                        <Activity size={16} className="text-[#4B87F8]/10" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/10 italic">Awaiting your response...</span>
                                      </div>
                                    )}

                                    {/* Message Box for Replies */}
                                    {!resolved && (
                                      <div className="flex flex-col lg:flex-row items-stretch gap-4 mt-10">
                                        <div className="relative flex-1">
                                          <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#4B87F8]/20">
                                            <MessageSquare size={16} />
                                          </div>
                                          <input
                                            type="text"
                                            value={replyInputs[thread.questionId] || ""}
                                            onChange={(e) => handleReplyChange(thread.questionId, e.target.value)}
                                            placeholder="Write your answer..."
                                            className="w-full bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/5 rounded-2xl pl-12 pr-6 py-4 md:py-5 text-sm font-bold tracking-tight outline-none focus:border-[#4B87F8]/30 transition-all text-[#4B87F8] placeholder:text-[#4B87F8]/20"
                                          />
                                        </div>
                                        <button
                                          onClick={() => handleSendReply(group.courseId._id, disc.lectureId, thread.questionId)}
                                          className="group flex items-center justify-center gap-3 px-8 md:px-12 py-4 md:py-5 bg-[#4B87F8] text-white rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-[0.2em] hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all shadow-xl hover:shadow-[#B0E0E6]/20 active:scale-95 border-2 border-transparent hover:border-white"
                                        >
                                          <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                          <span className="whitespace-nowrap">Send Help</span>
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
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

export default StudentQuestions;
