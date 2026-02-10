import React, { useState, useEffect, useContext, useRef } from "react";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import { toast } from "../../context/ToastContext";
import {
  CheckCircle,
  XCircle,
  Send,
  RefreshCw,
  MessageSquare,
  ShieldCheck,
  Lock,
  Unlock,
  User,
  Cpu,
  Terminal,
  Activity,
  ArrowUpRight,
  Zap,
  Globe
} from "lucide-react";



const Discussion = ({ courseId, lectureId = null }) => {
  const { getToken, backendUrl, userData } = useContext(AppContext);
  const [threads, setThreads] = useState([]);
  const [newQuestion, setNewQuestion] = useState("");
  const [replyInputs, setReplyInputs] = useState({});
  const [initialLoading, setInitialLoading] = useState(true);
  const [backgroundFetching, setBackgroundFetching] = useState(false);

  const isEducator = userData?.role === 'educator';
  const userId = userData?._id;
  const intervalRef = useRef(null);

  // ✅ Fetch all threads (lecture-based or course-based)
  const fetchThreads = async (isBackground = false) => {
    try {
      const token = await getToken();
      if (!isBackground) setInitialLoading(true);
      else setBackgroundFetching(true);

      const endpoint = lectureId
        ? `${backendUrl}/api/discussion/${courseId}/${lectureId}`
        : `${backendUrl}/api/discussion/${courseId}`;

      const { data } = await axios.get(endpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        const newThreads = data.threads.reverse();
        if (JSON.stringify(newThreads) !== JSON.stringify(threads)) {
          setThreads(newThreads);
        }
      }
    } catch (error) {
      if (!isBackground) toast.error("Failed to load discussions");
    } finally {
      setInitialLoading(false);
      setBackgroundFetching(false);
    }
  };

  // ⏱ Auto-refresh silently every 3s
  useEffect(() => {
    fetchThreads(false);
    intervalRef.current = setInterval(() => fetchThreads(true), 3000);
    return () => clearInterval(intervalRef.current);
  }, [courseId, lectureId]);

  // ✅ Start new discussion
  const startDiscussion = async () => {
    if (!newQuestion.trim()) return;

    try {
      const token = await getToken();
      const { data } = await axios.post(
        `${backendUrl}/api/discussion/start`,
        { courseId, lectureId, message: newQuestion },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success("Question posted successfully!");
        setNewQuestion("");
        fetchThreads(true);
      } else toast.error(data.message);
    } catch (error) {
      toast.error("Error: " + error.message);
    }
  };

  // ✅ Reply to a thread
  const sendReply = async (questionId) => {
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
        setReplyInputs((prev) => ({ ...prev, [questionId]: "" }));
        fetchThreads(true);
      } else toast.error(data.message);
    } catch (error) {
      toast.error("Failed to reply: " + error.message);
    }
  };

  // ✅ Mark discussion as resolved/open
  const markDiscussion = async (questionId, status) => {
    try {
      const token = await getToken();
      await axios.patch(
        `${backendUrl}/api/discussion/status`,
        { courseId, lectureId, questionId, status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(`Status Updated: ${status.toUpperCase()}`);
      fetchThreads(true);
    } catch (error) {
      toast.error("Failed to update status: " + error.message);
    }
  };

  // ✅ Format timestamps
  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }) + " // " + d.toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();
  };

  if (initialLoading && threads.length === 0)
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-6 px-4 text-center">
        <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#4B87F8]/30 animate-spin flex items-center justify-center">
          <RefreshCw size={24} className="text-[#4B87F8]" />
        </div>
        <p className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.4em] italic animate-pulse transition-all">Getting conversations...</p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-10 lg:px-20 py-8 md:py-12 space-y-10 md:space-y-12 font-sans selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">

      {/* 📟 Tactical Discussion Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8 group">
        <div className="space-y-4 w-full md:w-auto">
          <div className="flex items-center gap-4">
            <div className="w-8 md:w-10 h-1 bg-[#4B87F8]"></div>
            <span className="text-[9px] md:text-[10px] font-black text-[#4B87F8] uppercase tracking-[0.3em] md:tracking-[0.5em] italic">Questions & Answers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black italic text-[#4B87F8] uppercase tracking-tighter leading-none break-all sm:break-normal">
            Discussion <span className="text-[#FFD700]">Topics</span>
          </h2>
          <p className="text-[8px] md:text-[9px] font-bold text-[#4B87F8]/40 uppercase tracking-[0.2em] md:tracking-[0.4em] italic md:pl-14 leading-relaxed">
            {lectureId ? "Questions for this lecture" : "General course questions"}
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white border border-[#4B87F8]/10 p-4 rounded-2xl md:backdrop-blur-xl group-hover:border-[#4B87F8]/30 transition-all duration-500 shadow-sm w-full md:w-auto">
          {backgroundFetching ? (
            <Activity size={18} className="text-[#FFD700] animate-pulse" />
          ) : (
            <Globe size={18} className="text-[#4B87F8]/20" />
          )}
          <div className="flex flex-col">
            <span className="text-[8px] font-black text-[#4B87F8]/20 uppercase tracking-widest leading-none mb-1">Status</span>
            <button
              onClick={() => fetchThreads(true)}
              className="text-[10px] font-black italic text-[#4B87F8] hover:text-[#FFD700] transition-colors uppercase flex items-center gap-2"
            >
              Refresh <RefreshCw size={10} className={backgroundFetching ? "animate-spin" : ""} />
            </button>
          </div>
        </div>
      </div>

      {/* ✏️ New Discussion Node (students only) */}
      {!isEducator && (
        <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-5 sm:p-8 md:p-10 border border-[#4B87F8]/10 shadow-[0_20px_50px_rgba(75,135,248,0.03)] relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-[#4B87F8]/[0.02] to-transparent pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row gap-6">
            <div className="flex-1 relative">
              <Terminal size={14} className="absolute left-4 md:left-5 top-1/2 -translate-y-1/2 text-[#4B87F8]/30 md:w-4 md:h-4" />
              <input
                type="text"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder={lectureId ? "Ask a question..." : "Ask a general question..."}
                className="w-full bg-[#B0E0E6]/10 border border-[#4B87F8]/10 rounded-xl md:rounded-2xl py-4 md:py-5 pl-12 md:pl-14 pr-4 md:pr-6 text-[#4B87F8] font-bold text-xs md:text-sm focus:bg-white focus:ring-1 focus:ring-[#4B87F8]/30 outline-none transition-all placeholder:text-[#4B87F8]/20"
              />
            </div>
            <button
              onClick={startDiscussion}
              className="bg-[#4B87F8] text-white px-8 md:px-10 py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all shadow-xl shadow-[#4B87F8]/10 flex items-center justify-center gap-3 active:scale-95 group/btn"
            >
              Post Question <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {/* 💬 Discussion Matrix */}
      {threads.length > 0 ? (
        <div className="space-y-10">
          {threads.map((thread) => {
            const isOwner = thread.parentMessage.userId === userId;
            const resolved = thread.status === "resolved";

            return (
              <div
                key={thread.questionId}
                className={`bg-white rounded-[2rem] md:rounded-[2.5rem] border ${resolved ? "border-green-500/10 shadow-green-500/[0.02]" : "border-[#4B87F8]/10 shadow-sm"
                  } shadow-xl overflow-hidden group transition-all duration-500 relative`}
              >
                {/* Visual Scanner Line */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${resolved ? "bg-green-500" : "bg-[#4B87F8]"}`}></div>

                {/* 🧑‍🎓 Question Terminal */}
                <div className="p-5 sm:p-8 md:p-10 border-b border-[#4B87F8]/10">
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="relative shrink-0">
                      <img
                        src={thread.parentMessage.imageUrl || "/default-avatar.png"}
                        alt={thread.parentMessage.name}
                        className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl border border-[#4B87F8]/10 object-cover"
                      />
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 md:w-5 md:h-5 rounded-lg border-2 border-white flex items-center justify-center ${resolved ? "bg-green-500" : "bg-[#4B87F8]"}`}>
                        {resolved ? <ShieldCheck size={8} className="text-white md:w-2.5 md:h-2.5" /> : <Activity size={8} className="text-white animate-pulse md:w-2.5 md:h-2.5" />}
                      </div>
                    </div>

                    <div className="flex-1 space-y-4 w-full">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 md:gap-3">
                            <p className="text-base md:text-xl font-black italic text-[#4B87F8] uppercase tracking-tight">
                              {thread.parentMessage.name}
                            </p>
                            {isOwner && (
                              <span className="px-2 py-0.5 bg-[#4B87F8]/5 border border-[#4B87F8]/10 rounded text-[7px] md:text-[8px] font-black text-[#4B87F8] uppercase italic">AUTHOR</span>
                            )}
                          </div>
                          <p className="text-[9px] font-bold text-[#4B87F8]/30 uppercase tracking-widest italic">{formatDate(thread.parentMessage.createdAt)}</p>
                        </div>

                        <div className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl text-[8px] md:text-[9px] font-black uppercase tracking-widest flex items-center gap-2 border w-fit ${resolved ? "bg-green-500/5 text-green-500 border-green-500/10" : "bg-[#4B87F8]/5 text-[#4B87F8] border-[#4B87F8]/10"
                          }`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${resolved ? "bg-green-500" : "bg-[#FFD700] animate-pulse"}`}></div>
                          {resolved ? "Resolved" : "Open"}
                        </div>
                      </div>

                      <div className="bg-[#B0E0E6]/10 border border-[#4B87F8]/10 p-5 md:p-6 rounded-xl md:rounded-2xl relative overflow-hidden group/text">
                        <div className="absolute top-2 right-4 opacity-5 font-black italic text-[7px] md:text-[8px] uppercase tracking-widest text-[#4B87F8]">QUESTION</div>
                        <p className="text-[#4B87F8]/80 text-sm md:text-base leading-relaxed font-bold">
                          {thread.parentMessage.message}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 🧵 Reply Matrix */}
                <div className="p-5 sm:p-8 md:p-10 bg-[#B0E0E6]/10 space-y-6">
                  <div className="space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar pr-2 md:pr-4">
                    {thread.replies.length > 0 ? (
                      thread.replies.map((msg, i) => {
                        const isEdu = msg.isEducator;
                        return (
                          <div
                            key={i}
                            className={`p-4 md:p-6 rounded-xl md:rounded-2xl border transition-all duration-300 ${isEdu
                              ? "bg-white border-[#4B87F8]/20 shadow-sm"
                              : "bg-white/40 border-[#4B87F8]/5"
                              } relative overflow-hidden group/reply`}
                          >
                            {isEdu && <div className="absolute top-0 right-0 w-20 h-20 bg-[#4B87F8]/[0.02] blur-xl rounded-full pointer-events-none"></div>}

                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
                              <div className="flex flex-wrap items-center gap-2 md:gap-3">
                                <div className={`w-1.5 h-1.5 rounded-full ${isEdu ? "bg-[#FFD700] animate-pulse" : "bg-[#4B87F8]/10"}`}></div>
                                <p className="text-[11px] md:text-xs font-black italic text-[#4B87F8] uppercase tracking-tight leading-none">
                                  {msg.name}
                                </p>
                                {isEdu && (
                                  <span className="text-[7px] font-black bg-[#4B87F8] text-white px-2 py-0.5 rounded uppercase tracking-[0.1em] italic leading-none">EDUCATOR</span>
                                )}
                              </div>
                              <p className="text-[8px] md:text-[9px] font-bold text-[#4B87F8]/30 uppercase tracking-widest leading-none">{formatDate(msg.createdAt)}</p>
                            </div>
                            <p className="text-[#4B87F8]/70 text-[13px] md:text-sm leading-relaxed font-bold sm:pl-5 sm:border-l border-[#4B87F8]/10 group-hover/reply:border-[#4B87F8]/20 transition-all">{msg.message}</p>
                          </div>
                        );
                      })
                    ) : (
                      <div className="py-10 text-center opacity-40 italic">
                        <p className="text-[10px] font-black text-[#4B87F8]/20 uppercase tracking-[0.4em]">Waiting for replies...</p>
                      </div>
                    )}
                  </div>

                  {/* ✉️ Tactical Reply Port */}
                  {thread.status === "open" && (isEducator || isOwner) && (
                    <div className="flex flex-col md:flex-row gap-4 mt-6 pt-6 md:pt-8 border-t border-[#4B87F8]/10">
                      <div className="flex-1 relative">
                        <input
                          type="text"
                          value={replyInputs[thread.questionId] || ""}
                          onChange={(e) =>
                            setReplyInputs((prev) => ({
                              ...prev,
                              [thread.questionId]: e.target.value,
                            }))
                          }
                          placeholder="Write a reply..."
                          className="w-full bg-white border border-[#4B87F8]/10 rounded-xl py-3.5 md:py-4 px-5 md:px-6 text-[#4B87F8] font-bold text-xs focus:ring-1 focus:ring-[#4B87F8]/30 outline-none transition-all placeholder:text-[#4B87F8]/20"
                        />
                      </div>
                      <button
                        onClick={() => sendReply(thread.questionId)}
                        className="bg-white text-[#4B87F8]/60 px-6 md:px-8 py-3.5 md:py-4 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-[#4B87F8] hover:text-white transition-all flex items-center justify-center gap-3 border border-[#4B87F8]/10 hover:border-[#4B87F8]/50 active:scale-95 group/btn"
                      >
                        Send <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </button>
                    </div>
                  )}

                  {/* 🔒 Status Controls */}
                  {isOwner && (
                    <div className="flex justify-end mt-6 pt-4 border-t border-white/5">
                      {resolved ? (
                        <button
                          onClick={() => markDiscussion(thread.questionId, "open")}
                          className="flex items-center gap-3 text-[10px] font-black text-[#4B87F8] px-6 py-3 bg-[#4B87F8]/5 rounded-xl border border-[#4B87F8]/10 hover:border-red-500/50 hover:text-red-500 uppercase tracking-widest transition-all"
                        >
                          <Lock size={14} /> Reopen Discussion
                        </button>
                      ) : (
                        <button
                          onClick={() => markDiscussion(thread.questionId, "resolved")}
                          className="flex items-center gap-3 text-[10px] font-black text-[#4B87F8] px-6 py-3 bg-[#4B87F8]/5 rounded-xl border border-[#4B87F8]/10 hover:border-green-500/50 hover:text-green-500 uppercase tracking-widest transition-all"
                        >
                          <Unlock size={14} /> Mark as Resolved
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        !initialLoading && (
          <div className="py-24 md:py-32 flex flex-col items-center justify-center border-2 border-dashed border-[#4B87F8]/10 rounded-[2.5rem] md:rounded-[3rem] opacity-30 italic group hover:opacity-100 transition-all duration-1000">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-dashed border-[#4B87F8]/10 flex items-center justify-center mb-6 md:mb-8 group-hover:border-[#4B87F8] transition-colors">
              <MessageSquare size={32} className="text-[#4B87F8]/10 group-hover:text-[#4B87F8] transition-colors md:w-10 md:h-10" />
            </div>
            <p className="text-lg md:text-2xl font-black text-[#4B87F8]/40 uppercase tracking-tighter text-center px-6">No questions asked yet</p>
            <p className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[#4B87F8]/20 mt-2 text-center px-4">Start a conversation to get help from instructors and peers.</p>
          </div>
        )
      )}

      {/* 🚀 System Visualizer Effects */}
      <style>{`
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #4B87F822; border-radius: 99px; }
          @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
          .max-w-7xl > div { animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
          .max-w-7xl > div:nth-child(1) { animation-delay: 0.1s; }
          .max-w-7xl > div:nth-child(2) { animation-delay: 0.2s; }
          .max-w-7xl > div:nth-child(3) { animation-delay: 0.3s; }
       `}</style>
    </div>
  );
};

export default Discussion;

