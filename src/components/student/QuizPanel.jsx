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
        const token = await getToken();
        const { data } = await axios.get(
          `${backendUrl}/api/quiz/student/${courseId}?chapterId=${chapterId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (data.success && data.quizzes.length > 0) {
          const matchedQuiz = data.quizzes[0]; // Backend now filters by chapterId if provided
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
        <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#4B87F8]/30 animate-spin flex items-center justify-center">
          <RefreshCw size={24} className="text-[#4B87F8]" />
        </div>
        <p className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.4em] italic">Loading Quiz...</p>
      </div>
    );

  if (!quiz)
    return (
      <div className="text-center py-24 space-y-8">
        <ShieldAlert size={48} className="mx-auto text-[#4B87F8]/10" />
        <p className="text-[10px] font-black text-[#4B87F8]/30 uppercase tracking-[0.4em]">Quiz Not Found</p>
        <button onClick={onClose} className="px-10 py-4 bg-[#B0E0E6]/20 border border-[#4B87F8]/10 rounded-2xl font-black uppercase text-[10px] tracking-widest text-[#4B87F8] hover:bg-[#4B87F8] hover:text-white transition-all">Go Back</button>
      </div>
    );

  return (
    <motion.div
      className="mx-auto w-full p-4 sm:p-8 relative selection:bg-[#4B87F8]/20"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* 🔮 Tactical Background Grid Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#4B87F8 1px, transparent 1px), linear-gradient(90deg, #4B87F8 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>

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
              <div className="w-6 h-0.5 bg-[#4B87F8]"></div>
              <span className="text-[9px] font-black text-[#4B87F8] uppercase tracking-[0.5em] italic">Quiz_Ver_1.0</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black italic text-[#4B87F8] uppercase tracking-tighter leading-none">
              Knowledge <span className="text-[#FFD700]">Check</span>
            </h2>
            <p className="text-[10px] font-bold text-[#4B87F8]/60 uppercase tracking-[0.4em] italic">{quiz.title}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
            <div className="bg-white border border-[#4B87F8]/10 p-8 rounded-[2rem] space-y-2 relative overflow-hidden group shadow-sm">
              <div className="absolute -right-4 -bottom-4 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity"><Terminal size={120} className="text-[#4B87F8]" /></div>
              <p className="text-[9px] font-black text-[#4B87F8] uppercase tracking-widest">Questions</p>
              <p className="text-5xl font-black italic text-[#4B87F8] leading-none">{quiz.questions.length}</p>
            </div>
            <div className="bg-white border border-[#4B87F8]/10 p-8 rounded-[2rem] space-y-2 relative overflow-hidden group shadow-sm">
              <div className="absolute -right-4 -bottom-4 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity"><Clock size={120} className="text-[#4B87F8]" /></div>
              <p className="text-[9px] font-black text-[#4B87F8] uppercase tracking-widest">Passing Score</p>
              <p className="text-5xl font-black italic text-[#4B87F8] leading-none">{quiz.passPercentage}<span className="text-xl">%</span></p>
            </div>
            <div className={`bg-white border border-[#4B87F8]/10 p-8 rounded-[2rem] space-y-2 relative overflow-hidden group transition-all shadow-sm ${previousResult?.passed ? 'border-green-500/20' : ''}`}>
              <div className="absolute -right-4 -bottom-4 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity"><Trophy size={120} className="text-[#4B87F8]" /></div>
              <p className="text-[9px] font-black text-[#4B87F8] uppercase tracking-widest">Last Attempt</p>
              <p className={`text-5xl font-black italic leading-none ${previousResult?.passed ? 'text-green-500' : 'text-[#4B87F8]/20'}`}>
                {previousResult ? `${previousResult.score}%` : "N/A"}
              </p>
            </div>
          </div>

          <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#4B87F8]/10 rounded-[2.5rem] p-10 space-y-8 relative group shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-[#4B87F8]/5 to-transparent pointer-events-none"></div>
              <h3 className="text-xs font-black text-[#4B87F8] uppercase tracking-[0.3em] flex items-center gap-3">
                <Target size={16} className="text-[#4B87F8]" />
                Quiz Instructions
              </h3>
              <ul className="space-y-6">
                {[
                  "Answer all questions to complete the quiz.",
                  "You need 80% to pass this module.",
                  "All your attempts will be recorded.",
                  "Quiz progress will reset if you close the panel."
                ].map((txt, i) => (
                  <li key={i} className="flex gap-6 items-start">
                    <span className="text-[10px] font-black italic text-[#4B87F8]">0{i + 1}</span>
                    <span className="text-xs font-bold text-[#4B87F8]/60 uppercase tracking-tight italic leading-relaxed">{txt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div className="flex-1 bg-[#B0E0E6]/10 border border-[#4B87F8]/10 rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-center gap-4 group hover:bg-[#B0E0E6]/20 transition-all">
                <ShieldCheck size={40} className="text-[#4B87F8]/30 group-hover:text-[#4B87F8] transition-all" />
                <p className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.4em] italic mb-2">Quiz Ready</p>
                <p className="text-sm font-bold text-[#4B87F8]/60 uppercase italic leading-relaxed">Everything is ready. Click below to start your knowledge check.</p>
              </div>
              <button
                onClick={() => setStage("question")}
                className="group w-full py-8 bg-[#4B87F8] text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.3em] hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all shadow-[0_20px_50px_rgba(75,135,248,0.2)] flex items-center justify-center gap-4 active:scale-[0.98]"
              >
                Start Quiz <Zap size={20} className="group-hover:scale-125 transition-transform" />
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
            <div className="flex flex-col md:flex-row justify-between items-center bg-white border border-[#4B87F8]/10 rounded-[2rem] p-6 px-10 gap-6 shadow-sm">
              <div className="flex items-center gap-8">
                <div className="space-y-1">
                  <p className="text-[8px] font-black text-[#4B87F8]/30 uppercase tracking-widest">Progress</p>
                  <p className="text-xl font-black italic text-[#4B87F8] uppercase tracking-tighter">Question {currentQ + 1} <span className="text-[#4B87F8]/20">//</span> 0{quiz.questions.length}</p>
                </div>
                <div className="w-px h-10 bg-[#4B87F8]/10 hidden md:block"></div>
                <div className="space-y-1">
                  <p className="text-[8px] font-black text-[#4B87F8]/30 uppercase tracking-widest">Sync_Status</p>
                  <div className="flex gap-1.5">
                    {quiz.questions.map((_, i) => (
                      <div key={i} className={`w-3 h-1.5 rounded-sm transition-all duration-500 ${answers[quiz.questions[i]._id] ? 'bg-[#FFD700] shadow-[0_0_10px_rgba(255,215,0,0.5)]' : (i === currentQ ? 'bg-[#4B87F8]/40' : 'bg-[#4B87F8]/5')}`}></div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-[8px] font-black text-[#4B87F8]/30 uppercase tracking-widest">Transmission_Load</p>
                  <p className="text-xl font-black italic text-[#4B87F8]">{Math.round((Object.keys(answers).length / quiz.questions.length) * 100)}%</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#4B87F8]/10 flex items-center justify-center text-[#4B87F8]">
                  <Activity size={20} className="animate-pulse" />
                </div>
              </div>
            </div>

            {/* Question Terminal */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
              <div className="lg:col-span-3 bg-white border border-[#4B87F8]/10 rounded-[3rem] p-10 md:p-14 relative overflow-hidden group shadow-sm">
                <div className="absolute top-0 right-0 p-8 text-[#4B87F8]/5 pointer-events-none"><Maximize2 size={60} /></div>
                <div className="absolute top-8 left-10 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#4B87F8] animate-pulse"></div>
                  <span className="text-[9px] font-black text-[#4B87F8] uppercase tracking-widest italic">INQUIRY_IN_PROGRESS</span>
                </div>
                <div className="mt-8 space-y-6">
                  <h2 className="text-2xl md:text-4xl font-black italic text-[#4B87F8] uppercase tracking-tighter leading-[1.1]">
                    {quiz.questions[currentQ].questionText}
                  </h2>
                  <div className="w-12 h-1 bg-[#FFD700]"></div>
                </div>

                {/* Visual Decor */}
                <div className="mt-20 flex items-center gap-4 opacity-10">
                  <div className="flex-1 h-px bg-gradient-to-r from-[#4B87F8] to-transparent"></div>
                  <span className="text-[8px] font-black text-[#4B87F8] uppercase italic">TACTICAL_READOUT_V9</span>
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
                        ? "bg-[#4B87F8] border-[#4B87F8] shadow-[0_15px_40px_rgba(75,135,248,0.2)] translate-x-3"
                        : "bg-white border-[#4B87F8]/10 hover:border-[#4B87F8]/30 hover:bg-[#B0E0E6]/10"
                        }`}
                    >
                      {isSelected && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-full h-full -translate-x-full animate-flow pointer-events-none"></div>}
                      <div className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center shrink-0 transition-all duration-500 ${isSelected ? "bg-[#FFD700] border-[#FFD700] text-[#4B87F8] rotate-12" : "bg-[#B0E0E6]/10 border-[#4B87F8]/10 text-[#4B87F8]/30 group-hover/opt:border-[#4B87F8]/30"}`}>
                        <span className="text-xs font-black italic">{String.fromCharCode(65 + j)}</span>
                      </div>
                      <span className={`text-base font-black uppercase tracking-tight text-left transition-colors duration-500 ${isSelected ? "text-white" : "text-[#4B87F8]/60"}`}>{opt.text}</span>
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
                className={`flex-1 flex items-center justify-center gap-4 py-8 rounded-[2rem] border font-black uppercase text-[10px] tracking-widest transition-all ${currentQ === 0 ? "opacity-10 grayscale cursor-not-allowed" : "bg-white border border-[#4B87F8]/10 text-[#4B87F8]/40 hover:text-[#4B87F8] hover:bg-[#B0E0E6]/10 shadow-sm"
                  }`}
              >
                <ChevronLeft size={20} /> Previous
              </button>

              {currentQ < quiz.questions.length - 1 ? (
                <button
                  onClick={() => setCurrentQ((q) => q + 1)}
                  className="flex-[2] flex items-center justify-center gap-4 py-8 bg-[#4B87F8] text-white rounded-[2.25rem] font-black uppercase text-[10px] tracking-[0.2em] shadow-[0_20px_40px_rgba(75,135,248,0.2)] hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all group active:scale-[0.98]"
                >
                  Next Question <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="flex-[2] flex items-center justify-center gap-4 py-8 bg-[#4B87F8] text-white rounded-[2.25rem] font-black uppercase text-[10px] tracking-[0.2em] shadow-[0_20px_40px_rgba(75,135,248,0.2)] hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all group disabled:opacity-50 active:scale-[0.98]"
                >
                  {submitting ? <RefreshCw className="animate-spin" size={20} /> : <>Finish Quiz <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>}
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
            <div className="absolute inset-x-[-100px] top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-[#4B87F8]/30 to-transparent"></div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-40px] border-2 border-dashed border-[#4B87F8]/10 rounded-full"
            ></motion.div>
            <div className={`w-40 h-40 md:w-56 md:h-56 rounded-[3.5rem] border-4 flex flex-col items-center justify-center shadow-2xl relative z-10 ${result.passed ? "bg-green-500/5 border-green-500 shadow-green-500/20" : "bg-[#4B87F8]/5 border-[#4B87F8] shadow-[#4B87F8]/20"
              }`}>
              <p className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/30 mb-2">Final Score</p>
              <div className={`text-6xl md:text-8xl font-black italic tracking-tighter ${result.passed ? 'text-green-500' : 'text-[#4B87F8]'}`}>
                {result.score}<span className="text-xl md:text-2xl">%</span>
              </div>
            </div>
          </div>

          <div className="text-center space-y-6">
            <div className={`px-8 py-3 rounded-2xl border font-black uppercase text-xs tracking-[0.4em] inline-block ${result.passed ? "bg-green-500/10 text-green-500 border-green-500/20" : "bg-[#4B87F8]/10 text-[#4B87F8] border-[#4B87F8]/20"
              }`}>
              {result.passed ? "Quiz Passed" : "Quiz Failed"}
            </div>
            <p className="text-sm font-bold text-gray-500 uppercase italic max-w-lg mx-auto leading-relaxed">
              {result.passed
                ? "Congratulations! You have successfully passed this knowledge check. You can now proceed to the next module."
                : "You didn't reach the required score. Please review the module content and try again to unlock the next part."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl">
            <button onClick={onClose} className="flex-1 py-6 bg-white border border-[#4B87F8]/10 text-[#4B87F8] rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-[#B0E0E6]/20 transition-all shadow-sm">Close Quiz</button>
            <button
              onClick={() => { setStage("question"); setResult(null); setAnswers({}); setCurrentQ(0); }}
              className={`flex-[2] py-6 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all shadow-2xl ${result.passed ? "bg-green-600 text-white hover:bg-green-700" : "bg-[#4B87F8] text-white hover:bg-[#FFD700] hover:text-[#4B87F8] shadow-[#4B87F8]/30"
                }`}
            >
              {result.passed ? "Retake Quiz" : "Try Again"}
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

