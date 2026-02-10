import React, { useState, useEffect, useRef, useContext } from "react";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import {
  MessageSquare,
  X,
  Send,
  Cpu,
  Terminal,
  Activity,
  Zap,
  ShieldCheck,
  Bot,
  RefreshCw,
  Maximize2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const suggestedQuestions = [
  "What is HTML?",
  "Modern CSS Layouts",
  "React Hooks Logic",
  "JS Async Patterns",
];

const AITutorWidget = () => {
  const { backendUrl } = useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showWidget, setShowWidget] = useState(true);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // 🧠 Hide tutor while loading page
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const loadingVisible = document.querySelector(".loading-overlay");
      setShowWidget(!loadingVisible);
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  const sendMessage = async (text) => {
    const question = text || input;
    if (!question.trim()) return;

    const userMsg = { role: "user", text: question };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const { data } = await axios.post(`${backendUrl}/api/aitutor/ask`, {
        question,
        user: JSON.parse(localStorage.getItem("userData") || "{}"),
      });

      console.log("AI Tutor Response:", data);

      if (data.success) {
        setMessages((prev) => [
          ...prev,
          { role: "ai", text: data.answer },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "ai",
            text: data.error || "⚠️ [SYSTEM_ERROR]: Intelligence core quota reached. Transmission failed.",
          },
        ]);
      }
    } catch (error) {
      console.error("AI Tutor Error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: `⚠️ [CONNECTION_INTERRUPTED]: ${error.response?.data?.message || error.message || "Signal loss detected. Re-establish link."}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!showWidget) return null;

  return (
    <>
      {/* 📟 Tactical Floating Node */}
      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 group z-[1000]"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <div className="absolute inset-0 bg-[#4B87F8]/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
        <div className="relative w-full h-full bg-white border-2 border-[#4B87F8] shadow-[4px_4px_0_0_#FFD700] rounded-lg sm:rounded-xl flex items-center justify-center overflow-hidden transition-all group-hover:shadow-none group-hover:translate-x-1 group-hover:translate-y-1">
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                <X size={20} className="text-[#4B87F8] sm:w-6 sm:h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                className="relative"
              >
                <Bot size={20} className="text-[#4B87F8] group-hover:text-[#4B87F8] transition-colors sm:w-6 sm:h-6" />
                <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></div>
              </motion.div>
            )}
          </AnimatePresence>
          {/* Internal Scanline */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#4B87F8]/10 to-transparent w-full h-[40%] animate-scan pointer-events-none"></div>
        </div>
      </motion.button>

      {/* 🖥️ High-Fidelity Nodal Terminal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20, x: 20 }}
            className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[380px] md:w-[400px] h-[500px] sm:h-[550px] max-h-[calc(100vh-120px)] sm:max-h-[calc(100vh-160px)] bg-white/95 backdrop-blur-xl border-2 border-[#4B87F8] shadow-[6px_6px_0_0_rgba(75,135,248,0.2)] sm:shadow-[8px_8px_0_0_rgba(75,135,248,0.2)] rounded-xl sm:rounded-2xl flex flex-col z-[1000] overflow-hidden"
          >
            {/* Terminal Header */}
            <div className="p-3 sm:p-4 border-b border-[#4B87F8]/10 bg-[#B0E0E6]/20 flex items-center justify-between relative overflow-hidden">
              <div className="flex items-center gap-2 sm:gap-3 relative z-10">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#4B87F8]/10 border border-[#4B87F8]/30 flex items-center justify-center">
                  <Cpu size={14} className="text-[#4B87F8] animate-pulse sm:w-4 sm:h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] sm:text-[10px] font-black text-[#4B87F8] uppercase tracking-[0.2em] italic">Hecademy_AI</span>
                    <span className="px-1 py-0.5 bg-green-500/10 text-green-500 text-[5px] sm:text-[6px] font-bold rounded border border-green-500/20 uppercase">Core_Sync</span>
                  </div>
                  <span className="text-[7px] sm:text-[8px] font-bold text-[#4B87F8]/30 uppercase tracking-widest mt-0.5 block">ACTIVE_SYNC_LINK: NODAL_A1</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FFD700] animate-pulse"></div>
                <button onClick={() => setIsOpen(false)} className="text-[#4B87F8]/20 hover:text-[#4B87F8] transition-colors p-1">
                  <X size={14} className="sm:w-4 sm:h-4" />
                </button>
              </div>
              {/* Scanline Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#4B87F8]/5 to-transparent w-full h-[40%] animate-scan pointer-events-none opacity-30"></div>
            </div>

            {/* Analysis Stream */}
            <div
              ref={scrollRef}
              className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 sm:space-y-6 custom-scrollbar"
            >
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-6 sm:space-y-8 opacity-60 italic">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-dashed border-[#4B87F8]/20 flex items-center justify-center">
                    <Terminal size={24} className="text-[#4B87F8]/20 sm:w-8 sm:h-8" />
                  </div>
                  <div className="space-y-3 sm:space-y-4">
                    <p className="text-[10px] sm:text-xs font-black text-[#4B87F8] uppercase tracking-[0.3em]">Awaiting_Intelligence_Queries</p>
                    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                      {suggestedQuestions.map((q, i) => (
                        <button
                          key={i}
                          onClick={() => sendMessage(q)}
                          className="px-3 py-1.5 sm:px-4 sm:py-2 bg-[#B0E0E6]/20 border border-[#4B87F8]/10 rounded-lg sm:rounded-xl text-[8px] sm:text-[9px] font-black text-[#4B87F8] uppercase tracking-widest hover:border-[#4B87F8]/50 hover:bg-[#B0E0E6]/40 transition-all active:scale-95"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                    <span className="text-[6px] sm:text-[7px] font-black text-[#4B87F8]/40 uppercase tracking-widest">
                      {msg.role === "user" ? "Transmission_Input" : "Analysis_Output"}
                    </span>
                    <div className={`w-1 h-1 rounded-full ${msg.role === "user" ? "bg-[#4B87F8]/20" : "bg-[#FFD700]"}`}></div>
                  </div>
                  <div
                    className={`p-3 sm:p-4 rounded-lg sm:rounded-xl text-[11px] sm:text-xs leading-relaxed font-bold border ${msg.role === "user"
                      ? "bg-[#4B87F8] text-white border-white/10"
                      : "bg-[#B0E0E6]/30 text-[#4B87F8] border-[#4B87F8]/10 italic shadow-[0_10px_30px_rgba(75,135,248,0.05)]"
                      }`}
                    style={{ maxWidth: "85%" }}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {loading && (
                <div className="flex flex-col items-start space-y-2">
                  <div className="flex items-center gap-2 mb-1 sm:mb-2">
                    <span className="text-[6px] sm:text-[7px] font-black text-[#FFD700] uppercase tracking-widest">Analyzing_Frequency</span>
                    <Activity size={8} className="text-[#FFD700] animate-pulse" />
                  </div>
                  <div className="bg-[#B0E0E6]/10 border border-[#4B87F8]/10 p-3 sm:p-4 rounded-lg sm:rounded-xl flex items-center gap-3">
                    <RefreshCw size={10} className="text-[#FFD700] animate-spin sm:w-3 sm:h-3" />
                    <span className="text-[9px] sm:text-[10px] font-bold text-[#4B87F8]/60 uppercase tracking-widest animate-pulse transition-all">Computing_Nodal_Response...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Port */}
            <div className="p-3 sm:p-4 bg-[#B0E0E6]/20 border-t border-[#4B87F8]/10 relative">
              <div className="relative flex items-center gap-2 sm:gap-3">
                <div className="flex-1 relative">
                  <Terminal size={10} className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-[#4B87F8]/40 sm:w-3 sm:h-3" />
                  <input
                    type="text"
                    placeholder="Input Inquiry..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    className="w-full bg-white border border-[#4B87F8]/20 rounded-lg sm:rounded-xl py-3 sm:py-4 pl-10 sm:pl-12 pr-4 sm:pr-6 text-[#4B87F8] font-bold text-[10px] sm:text-xs focus:ring-1 focus:ring-[#4B87F8]/50 outline-none transition-all placeholder:text-[#4B87F8]/20"
                  />
                </div>
                <button
                  onClick={() => sendMessage()}
                  disabled={loading}
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-[#4B87F8] text-white rounded-lg sm:rounded-xl flex items-center justify-center hover:bg-[#FFD700] hover:shadow-[4px_4px_0_0_#4B87F8] transition-all active:scale-95 disabled:opacity-50 group border border-white"
                >
                  <Send size={14} className="sm:w-4.5 sm:h-4.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #4B87F833; border-radius: 99px; }
        @keyframes scan { from { transform: translateY(-100%); } to { transform: translateY(400%); } }
        .animate-scan { animation: scan 6s linear infinite; }
      `}</style>
    </>
  );
};

export default AITutorWidget;

