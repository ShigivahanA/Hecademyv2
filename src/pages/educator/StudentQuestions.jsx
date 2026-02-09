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

const EDUCATOR_IDS = [
  "user_32g4gPbfjrB9tHbEPwqUXnh0wel",
  "user_335XtmAQo0FtLNgyIJDK01Wrf4f",
];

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
      toast.error("Comms link failed");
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
        toast.success("Signal Synchronized");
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
      <div className='min-h-screen flex items-center justify-center bg-[#F5F5F7]'>
        <div className='flex flex-col items-center gap-4'>
          <div className="w-12 h-12 border-4 border-[#D84040]/10 border-t-[#D84040] rounded-full animate-spin"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black/20 italic">Scanning_Frequencies...</span>
        </div>
      </div>
    );

  return (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 max-w-7xl mx-auto space-y-8 md:space-y-12'>

      {/* 🚀 Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#D84040]/10 border border-[#D84040]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#D84040]">Comms_Terminal</span>
          </div>
          <div className="h-px flex-1 bg-black/5"></div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-4 md:gap-6">
            <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#1D1616] industrial-title">
              Intelligence_Interface
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={fetchAllQuestions}
              className="group flex-1 md:flex-none flex items-center justify-center gap-3 px-6 py-2.5 bg-[#1D1616] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#D84040] transition-all"
            >
              <RefreshCw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
              Rescan_Link
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[9px] font-black uppercase tracking-widest text-green-600">Secure Line</span>
            </div>
          </div>
        </div>
      </header>

      {/* 📟 Intelligence Stream: Discussions */}
      {groupedDiscussions.length === 0 ? (
        <div className="p-12 md:p-24 text-center space-y-4 border border-black/5 rounded-[2rem] md:rounded-[2.5rem] bg-white/40">
          <MessageSquare size={40} className="mx-auto text-black/10 animate-pulse" />
          <p className="text-[11px] font-black uppercase tracking-[0.5em] text-black/20 italic">No_Encrypted_Transmissions_Detected</p>
        </div>
      ) : (
        <div className="space-y-6 md:space-y-8">
          {groupedDiscussions.map((group, index) => {
            const isExpanded = expandedCourse === index;
            const courseTitle = group.courseId?.courseTitle || "Unknown Archive";
            const totalThreads = group.items.reduce((sum, d) => sum + (d.threads?.length || 0), 0);

            return (
              <div key={index} className="group overflow-hidden rounded-[2rem] md:rounded-[2.5rem] border border-black/5 bg-white/40 hover:bg-white/60 transition-all duration-500 hover:shadow-xl hover:shadow-[#D84040]/5">
                {/* Course Block Header */}
                <div
                  className={`flex justify-between items-center p-6 md:p-8 cursor-pointer transition-all ${isExpanded ? 'bg-[#1D1616] text-white' : ''}`}
                  onClick={() => setExpandedCourse(isExpanded ? null : index)}
                >
                  <div className="flex items-center gap-4 md:gap-6 min-w-0">
                    <div className={`p-3 md:p-4 rounded-xl md:rounded-2xl shrink-0 ${isExpanded ? 'bg-[#D84040]' : 'bg-black/5'} transition-colors`}>
                      <Archive size={18} className={isExpanded ? 'text-white' : 'text-black/40'} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <h2 className="text-lg md:text-xl font-black italic uppercase tracking-tighter truncate md:max-w-md">
                        {courseTitle}
                      </h2>
                      <span className={`text-[8px] md:text-[9px] font-black uppercase tracking-widest truncate ${isExpanded ? 'text-white/40' : 'text-black/20'}`}>
                        0x{group.courseId?._id?.slice(-6).toUpperCase() || "NULL"} • {totalThreads}_Threads
                      </span>
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp size={20} className="text-[#D84040] shrink-0 ml-2" /> : <ChevronDown size={20} className="text-black/20 shrink-0 ml-2" />}
                </div>

                {/* Lecture Threads List */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-black/5"
                    >
                      <div className="p-4 md:p-8 space-y-6 md:space-y-8">
                        {group.items.map((disc, dIndex) => (
                          <div key={dIndex} className="space-y-6">
                            {disc.threads.map((thread, i) => {
                              const resolved = thread.status?.toLowerCase() === "resolved";

                              return (
                                <div key={i} className="relative bg-white border border-black/5 rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-8 space-y-6 shadow-sm hover:shadow-md transition-shadow">
                                  {/* Thread Header */}
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="flex flex-wrap items-center gap-3">
                                      <div className="px-3 py-1 bg-[#D84040]/5 border border-[#D84040]/10 rounded-lg">
                                        <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-[#D84040] line-clamp-1">
                                          {group.courseId?.courseContent?.flatMap(ch => ch.chapterContent).find(lec => lec.lectureId === disc.lectureId)?.lectureTitle.toUpperCase() || "GEN_COMM"}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-1.5 px-3 py-1 bg-black/5 rounded-lg whitespace-nowrap">
                                        <Clock size={10} className="text-black/30" />
                                        <span className="text-[8px] font-black uppercase tracking-widest text-black/30">
                                          {new Date(thread.parentMessage.createdAt).toLocaleDateString()}
                                        </span>
                                      </div>
                                    </div>

                                    <div className={`flex items-center w-fit gap-2 px-3 py-1 rounded-full border ${resolved ? 'bg-green-500/10 border-green-500/20 text-green-600' : 'bg-[#D84040]/5 border-[#D84040]/10 text-[#D84040]'}`}>
                                      <div className={`w-1 h-1 rounded-full ${resolved ? 'bg-green-500' : 'bg-[#D84040] animate-pulse'}`}></div>
                                      <span className="text-[8px] font-black uppercase tracking-widest whitespace-nowrap">{resolved ? "Resolved" : "Active_Signal"}</span>
                                    </div>
                                  </div>

                                  {/* Primary Transmission */}
                                  <div className="flex items-start gap-4 md:gap-6">
                                    <div className="relative shrink-0">
                                      <div className="absolute inset-0 bg-[#D84040]/10 blur-sm rounded-full"></div>
                                      <img
                                        src={thread.parentMessage.imageUrl || "/default-avatar.png"}
                                        alt={thread.parentMessage.name}
                                        className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl object-cover ring-2 ring-black/5"
                                      />
                                    </div>
                                    <div className="flex-1 min-w-0 space-y-2 md:space-y-3">
                                      <div className="flex flex-col">
                                        <span className="text-sm font-black text-[#1D1616] tracking-tight truncate">{thread.parentMessage.name}</span>
                                        <span className="text-[8px] font-bold text-black/20 uppercase tracking-[0.2em]">Origin_Point</span>
                                      </div>
                                      <p className="text-xs md:text-sm font-medium text-black/70 leading-relaxed italic break-words-industrial">
                                        "{thread.parentMessage.message}"
                                      </p>
                                    </div>
                                  </div>

                                  {/* Sub-Threads: Synchronized Replies */}
                                  <div className="pl-4 md:pl-16 space-y-4 border-l-2 border-black/5">
                                    {thread.replies?.length > 0 ? (
                                      thread.replies.map((reply, rIndex) => {
                                        const isStaff = EDUCATOR_IDS.includes(reply.userId);
                                        return (
                                          <div key={rIndex} className={`group/reply relative p-4 md:p-5 rounded-xl md:rounded-2xl transition-all ${isStaff ? 'bg-[#1D1616] text-white shadow-xl' : 'bg-black/5 text-black/60'}`}>
                                            <div className="flex items-start gap-3 md:gap-4">
                                              <img
                                                src={reply.imageUrl || "/default-avatar.png"}
                                                alt={reply.name}
                                                className="w-7 h-7 md:w-8 md:h-8 rounded-lg md:rounded-xl border border-black/5 shrink-0"
                                              />
                                              <div className="min-w-0 space-y-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                  <span className={`text-[10px] md:text-[11px] font-black uppercase tracking-tight truncate ${isStaff ? 'text-white' : 'text-[#1D1616]'}`}>{reply.name}</span>
                                                  {isStaff && (
                                                    <div className="px-2 py-0.5 bg-[#D84040] rounded text-[7px] md:text-[8px] font-black uppercase tracking-widest text-white shadow-lg shadow-red-500/20 whitespace-nowrap">
                                                      Override
                                                    </div>
                                                  )}
                                                </div>
                                                <p className="text-[11px] md:text-xs font-medium leading-relaxed opacity-80 break-words-industrial">{reply.message}</p>
                                                <span className="block text-[7px] md:text-[8px] font-bold uppercase tracking-widest opacity-30 pt-1 whitespace-nowrap">
                                                  {new Date(reply.createdAt).toLocaleTimeString()}
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                        );
                                      })
                                    ) : (
                                      <div className="flex items-center gap-2 py-4">
                                        <Activity size={12} className="text-black/10" />
                                        <span className="text-[9px] font-black uppercase tracking-widest text-black/10 italic">Waiting_For_Response...</span>
                                      </div>
                                    )}

                                    {/* Command Input for Replies */}
                                    {!resolved && (
                                      <div className="flex flex-col lg:flex-row items-stretch gap-3 mt-6">
                                        <div className="relative flex-1">
                                          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-black/20">
                                            <Terminal size={14} />
                                          </div>
                                          <input
                                            type="text"
                                            value={replyInputs[thread.questionId] || ""}
                                            onChange={(e) => handleReplyChange(thread.questionId, e.target.value)}
                                            placeholder="Enter transmission..."
                                            className="w-full bg-[#F5F5F7] border border-black/5 rounded-xl md:rounded-2xl pl-10 pr-6 py-3 md:py-4 text-[11px] md:text-xs font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all"
                                          />
                                        </div>
                                        <button
                                          onClick={() => handleSendReply(group.courseId._id, disc.lectureId, thread.questionId)}
                                          className="group flex items-center justify-center gap-3 px-6 md:px-8 py-3 md:py-4 bg-[#1D1616] text-white rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-widest hover:bg-[#D84040] transition-all shadow-xl hover:shadow-red-500/10 active:scale-95"
                                        >
                                          <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                          <span className="whitespace-nowrap">Sync Signal</span>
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
    </div>
  );
};

export default StudentQuestions;

