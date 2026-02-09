import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import { toast } from "../../context/ToastContext";
import {
  Loader2,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Terminal,
  Cpu,
  Zap,
  Activity,
  ShieldCheck,
  ShieldAlert,
  ArrowUpRight,
  RefreshCw,
  Target,
  Trophy,
  Maximize2,
  Clock
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const QuizPanel = ({ courseId, chapterId, onClose, onPass }) => {
  const { backendUrl, getToken, userData } = useContext(AppContext);
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stage, setStage] = useState("info");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [previousResult, setPreviousResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // ✅ Get user's last attempt
  const getPreviousQuizResult = () => {
    if (!userData || !userData.activityLog) return null;

    const attempts = userData.activityLog
      .filter((log) => {
        const logCourseId =
          typeof log.courseId === "object"
            ? log.courseId?._id || log.courseId?.$oid
            : log.courseId;

        return (
          log.action === "completed_quiz" &&
          logCourseId === courseId &&
          log.details?.chapterId === chapterId
        );
      })
      .sort(
        (a, b) =>
          new Date(b.timestamp?.$date || b.timestamp) -
          new Date(a.timestamp?.$date || a.timestamp)
      );

    return attempts.length > 0
      ? {
        score: attempts[0].details?.score ?? 0,
        passed: attempts[0].details?.passed ?? false,
      }
      : null;
  };

  // ✅ Fetch Quiz
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/quiz/student/${courseId}?chapterId=${chapterId}`
        );
        if (data.success && data.quizzes.length > 0) {
          const matchedQuiz = data.quizzes.find(
            (q) => q.chapterId === chapterId
          );
          if (matchedQuiz) {
            setQuiz(matchedQuiz);
            setPreviousResult(getPreviousQuizResult());
          } else toast.error("Deployment Error: No quiz archive found.");
        } else toast.error("Deployment Error: No quiz archive found.");
      } catch (error) {
        toast.error("Sequence Failure: Failed to fetch quiz nodes.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [chapterId, courseId]);

  // ✅ Submit Quiz
  const handleSubmit = async () => {
    if (!quiz) return;
    if (Object.keys(answers).length < quiz.questions.length)
      return toast.warn("Integrity Error: Complete all nodal answers before submission.");

    try {
      setSubmitting(true);
      const token = await getToken();
      const { data } = await axios.post(
        `${backendUrl}/api/quiz/submit`,
        {
          quizId: quiz._id,
          answers: Object.entries(answers).map(
            ([questionId, selectedOption]) => ({
              questionId,
              selectedOption,
            })
          ),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        setResult(data);
        setStage("result");
        setPreviousResult(getPreviousQuizResult());
        if (data.passed) onPass(chapterId);
      } else toast.error(data.message);
    } catch (error) {
      toast.error("Transmission Error: " + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-6">
        <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#D84040]/30 animate-spin flex items-center justify-center">
          <RefreshCw size={24} className="text-[#D84040]" />
        </div>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] italic">Establishing_Quiz_Link...</p>
      </div>
    );

  if (!quiz)
    return (
      <div className="text-center py-24 space-y-8">
        <ShieldAlert size={48} className="mx-auto text-white/10" />
        <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Null_Sequence_Detected</p>
        <button onClick={onClose} className="px-10 py-4 bg-white/5 border border-white/10 rounded-2xl font-black uppercase text-[10px] tracking-widest text-white hover:bg-[#D84040]">Return_to_Course</button>
      </div>
    );

  return (
    <motion.div
      className="mx-auto w-full p-4 sm:p-8 relative selection:bg-[#D84040]/20"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* 🔮 Tactical Background Grid Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#D84040 1px, transparent 1px), linear-gradient(90deg, #D84040 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>

      {/* === QUIZ INFO STAGE === */}
      {stage === "info" && (
        <motion.div
          key="info"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-12"
        >
          <div className="text-center space-y-4 relative z-10">
            <div className="flex items-center justify-center gap-3">
              <div className="w-6 h-0.5 bg-[#D84040]"></div>
              <span className="text-[9px] font-black text-[#D84040] uppercase tracking-[0.5em] italic">EVAL_PROTO_V.11</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black italic text-black uppercase tracking-tighter leading-none">
              Nodal_<span className="text-[#D84040]">Validation</span>
            </h2>
            <p className="text-[10px] font-bold text-black uppercase tracking-[0.4em] italic">{quiz.title}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
            <div className="bg-[#1D1616] border border-white/5 p-8 rounded-[2rem] space-y-2 relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity"><Terminal size={120} /></div>
              <p className="text-[9px] font-black text-[#D84040] uppercase tracking-widest">Question_Nodes</p>
              <p className="text-5xl font-black italic text-white leading-none">{quiz.questions.length}</p>
            </div>
            <div className="bg-[#1D1616] border border-white/5 p-8 rounded-[2rem] space-y-2 relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity"><Clock size={120} /></div>
              <p className="text-[9px] font-black text-[#D84040] uppercase tracking-widest">Min_Threshold</p>
              <p className="text-5xl font-black italic text-white leading-none">{quiz.passPercentage}<span className="text-xl">%</span></p>
            </div>
            <div className={`bg-[#1D1616] border border-white/5 p-8 rounded-[2rem] space-y-2 relative overflow-hidden group transition-all ${previousResult?.passed ? 'border-green-500/20' : ''}`}>
              <div className="absolute -right-4 -bottom-4 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity"><Trophy size={120} /></div>
              <p className="text-[9px] font-black text-[#D84040] uppercase tracking-widest">Prev_Archived_Score</p>
              <p className={`text-5xl font-black italic leading-none ${previousResult?.passed ? 'text-green-500' : 'text-white/20'}`}>
                {previousResult ? `${previousResult.score}%` : "NULL"}
              </p>
            </div>
          </div>

          <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#1D1616] border border-white/10 rounded-[2.5rem] p-10 space-y-8 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#D84040]/5 to-transparent pointer-events-none"></div>
              <h3 className="text-xs font-black text-white uppercase tracking-[0.3em] flex items-center gap-3">
                <Target size={16} className="text-[#D84040]" />
                Operational_Directives
              </h3>
              <ul className="space-y-6">
                {[
                  "Answer all nodes to bypass synchronization gate.",
                  "Threshold is 80% for primary authorization.",
                  "Recursive attempts are logged in audit trail.",
                  "Session lock is active during evaluation."
                ].map((txt, i) => (
                  <li key={i} className="flex gap-6 items-start">
                    <span className="text-[10px] font-black italic text-[#D84040]">0{i + 1}</span>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-tight italic leading-relaxed">{txt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-center gap-4 group hover:bg-white/[0.04] transition-all">
                <ShieldCheck size={40} className="text-[#D84040]/30 group-hover:text-[#D84040] transition-all" />
                <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] italic mb-2">Security_Clearance</p>
                <p className="text-sm font-bold text-gray-500 uppercase italic leading-relaxed">System verified. Awaiting nodal input to start synchronization sequence.</p>
              </div>
              <button
                onClick={() => setStage("question")}
                className="group w-full py-8 bg-[#D84040] text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.3em] hover:bg-red-600 transition-all shadow-[0_20px_50px_rgba(216,64,64,0.4)] flex items-center justify-center gap-4 active:scale-[0.98]"
              >
                Start_Nodal_Scan <Zap size={20} className="group-hover:scale-125 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* === QUESTION STAGE === */}
      {stage === "question" && (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-6xl mx-auto flex flex-col gap-10"
          >
            {/* HUD Status Bar */}
            <div className="flex flex-col md:flex-row justify-between items-center bg-[#1D1616] border border-white/10 rounded-[2rem] p-6 px-10 gap-6">
              <div className="flex items-center gap-8">
                <div className="space-y-1">
                  <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">Sequence</p>
                  <p className="text-xl font-black italic text-white uppercase tracking-tighter">NODE_0{currentQ + 1} <span className="text-white/20">//</span> 0{quiz.questions.length}</p>
                </div>
                <div className="w-px h-10 bg-white/10 hidden md:block"></div>
                <div className="space-y-1">
                  <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">Sync_Status</p>
                  <div className="flex gap-1.5">
                    {quiz.questions.map((_, i) => (
                      <div key={i} className={`w-3 h-1.5 rounded-sm transition-all duration-500 ${answers[quiz.questions[i]._id] ? 'bg-[#D84040] shadow-[0_0_10px_rgba(216,64,64,0.5)]' : (i === currentQ ? 'bg-white/40' : 'bg-white/5')}`}></div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">Transmission_Load</p>
                  <p className="text-xl font-black italic text-[#D84040]">{Math.round((Object.keys(answers).length / quiz.questions.length) * 100)}%</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#D84040]/10 flex items-center justify-center text-[#D84040]">
                  <Activity size={20} className="animate-pulse" />
                </div>
              </div>
            </div>

            {/* Question Terminal */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
              <div className="lg:col-span-3 bg-[#1D1616] border border-white/10 rounded-[3rem] p-10 md:p-14 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 text-white/5 pointer-events-none"><Maximize2 size={60} /></div>
                <div className="absolute top-8 left-10 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#D84040] animate-pulse"></div>
                  <span className="text-[9px] font-black text-[#D84040] uppercase tracking-widest italic">INQUIRY_IN_PROGRESS</span>
                </div>
                <div className="mt-8 space-y-6">
                  <h2 className="text-2xl md:text-4xl font-black italic text-white uppercase tracking-tighter leading-[1.1]">
                    {quiz.questions[currentQ].questionText}
                  </h2>
                  <div className="w-12 h-1 bg-[#D84040]"></div>
                </div>

                {/* Visual Decor */}
                <div className="mt-20 flex items-center gap-4 opacity-10">
                  <div className="flex-1 h-px bg-gradient-to-r from-white to-transparent"></div>
                  <span className="text-[8px] font-black text-white uppercase italic">TACTICAL_READOUT_V9</span>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-4">
                {quiz.questions[currentQ].options.map((opt, j) => {
                  const isSelected = answers[quiz.questions[currentQ]._id] === opt.text;
                  return (
                    <button
                      key={j}
                      onClick={() => setAnswers({ ...answers, [quiz.questions[currentQ]._id]: opt.text })}
                      className={`w-full group/opt flex items-center gap-6 p-6 md:p-8 rounded-[2rem] border transition-all duration-500 relative overflow-hidden ${isSelected
                        ? "bg-[#D84040] border-[#D84040] shadow-[0_15px_40px_rgba(216,64,64,0.4)] translate-x-3"
                        : "bg-black border-white/10 hover:border-white/30 hover:bg-[#D84040]"
                        }`}
                    >
                      {isSelected && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-full h-full -translate-x-full animate-flow pointer-events-none"></div>}
                      <div className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center shrink-0 transition-all duration-500 ${isSelected ? "bg-white border-white text-[#D84040] rotate-12" : "bg-white/5 border-white/10 text-white/30 group-hover/opt:border-white/30"}`}>
                        <span className="text-xs font-black italic">{String.fromCharCode(65 + j)}</span>
                      </div>
                      <span className={`text-base font-black uppercase tracking-tight text-left transition-colors duration-500 ${isSelected ? "text-white" : "text-gray-400"}`}>{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tactical Footer Navigation */}
            <div className="flex flex-col sm:flex-row gap-6">
              <button
                disabled={currentQ === 0}
                onClick={() => setCurrentQ((q) => q - 1)}
                className={`flex-1 flex items-center justify-center gap-4 py-8 rounded-[2rem] border font-black uppercase text-[10px] tracking-widest transition-all ${currentQ === 0 ? "opacity-10 grayscale cursor-not-allowed" : "bg-white/5 border-white/10 text-white/40 hover:text-white hover:bg-white/10"
                  }`}
              >
                <ChevronLeft size={20} /> Prev_Sequence
              </button>

              {currentQ < quiz.questions.length - 1 ? (
                <button
                  onClick={() => setCurrentQ((q) => q + 1)}
                  className="flex-[2] flex items-center justify-center gap-4 py-8 bg-[#D84040] text-white rounded-[2.25rem] font-black uppercase text-[10px] tracking-[0.2em] shadow-[0_20px_40px_rgba(216,64,64,0.3)] hover:bg-red-600 transition-all group active:scale-[0.98]"
                >
                  Next_Sequence <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="flex-[2] flex items-center justify-center gap-4 py-8 bg-[#D84040] text-white rounded-[2.25rem] font-black uppercase text-[10px] tracking-[0.2em] shadow-[0_20px_40px_rgba(216,64,64,0.3)] hover:bg-red-600 transition-all group disabled:opacity-50 active:scale-[0.98]"
                >
                  {submitting ? <RefreshCw className="animate-spin" size={20} /> : <>Commence_Finalization <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>}
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      {/* === RESULT STAGE === */}
      {stage === "result" && result && (
        <motion.div
          key="result"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-12 py-10"
        >
          <div className="relative">
            <div className="absolute inset-x-[-100px] top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-[#D84040]/30 to-transparent"></div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-40px] border-2 border-dashed border-[#D84040]/10 rounded-full"
            ></motion.div>
            <div className={`w-40 h-40 md:w-56 md:h-56 rounded-[3.5rem] border-4 flex flex-col items-center justify-center shadow-2xl relative z-10 ${result.passed ? "bg-green-500/5 border-green-500 shadow-green-500/20" : "bg-[#D84040]/5 border-[#D84040] shadow-[#D84040]/20"
              }`}>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-2">Final_Score</p>
              <div className={`text-6xl md:text-8xl font-black italic tracking-tighter ${result.passed ? 'text-green-500' : 'text-[#D84040]'}`}>
                {result.score}<span className="text-xl md:text-2xl">%</span>
              </div>
            </div>
          </div>

          <div className="text-center space-y-6">
            <div className={`px-8 py-3 rounded-2xl border font-black uppercase text-xs tracking-[0.4em] inline-block ${result.passed ? "bg-green-500/10 text-green-500 border-green-500/20" : "bg-[#D84040]/10 text-[#D84040] border-[#D84040]/20"
              }`}>
              {result.passed ? "Operational_Success" : "Protocol_Rejected"}
            </div>
            <p className="text-sm font-bold text-gray-500 uppercase italic max-w-lg mx-auto leading-relaxed">
              {result.passed
                ? "Synchronization established. Nodal progress has been committed to the main directory. Proceed to next sequence."
                : "Data integrity below threshold. Sequence rejected. Recursive analysis of current nodes is advised before retry."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl">
            <button onClick={onClose} className="flex-1 py-6 bg-black text-white border border-white/10 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-[#D84040] transition-all">Exit_Terminal</button>
            <button
              onClick={() => { setStage("question"); setResult(null); setAnswers({}); setCurrentQ(0); }}
              className={`flex-[2] py-6 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all shadow-2xl ${result.passed ? "bg-green-600 text-white hover:bg-green-700" : "bg-[#D84040] text-white hover:bg-red-600 shadow-[#D84040]/30"
                }`}
            >
              {result.passed ? "Re-Authenticate_Node" : "Initiate_Recursive_Scan"}
            </button>
          </div>
        </motion.div>
      )}

      <style>{`
        @keyframes flow { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
        .animate-flow { animation: flow 2s linear infinite; }
      `}</style>
    </motion.div>
  );
};

export default QuizPanel;

