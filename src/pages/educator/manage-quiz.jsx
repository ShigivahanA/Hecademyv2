// src/pages/educator/ManageQuiz.jsx
import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import { toast } from "../../context/ToastContext";
import {
  Loader2,
  Trash2,
  Edit3,
  Save,
  X,
  Plus,
  CheckCircle2,
  RefreshCw,
  Zap,
  Cpu,
  ShieldCheck,
  Terminal,
  Activity,
  Layers,
  ArrowRight,
  Archive,
  BarChart3,
  Search,
  BookOpen
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ManageQuiz = () => {
  const { backendUrl, getToken } = useContext(AppContext);
  const [tab, setTab] = useState("add");

  // Add tab
  const [courses, setCourses] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [form, setForm] = useState({
    courseId: "",
    chapterId: "",
    title: "",
    passPercentage: 80,
    questionsText: "",
    optionsText: "",
    answersText: "",
  });

  // Manage tab
  const [quizzes, setQuizzes] = useState([]);
  const [loadingQuizzes, setLoadingQuizzes] = useState(false);
  const [savingQuizId, setSavingQuizId] = useState(null);

  // Fetch courses for Add tab
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoadingCourses(true);
        const token = await getToken();
        const { data } = await axios.get(`${backendUrl}/api/educator/courses`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (data.success) setCourses(data.courses);
      } catch {
        toast.error("Failed to load course registry");
      } finally {
        setLoadingCourses(false);
      }
    };
    fetchCourses();
  }, []);

  // Fetch quizzes for Manage tab
  const fetchQuizzes = async () => {
    try {
      setLoadingQuizzes(true);
      const token = await getToken();
      const { data } = await axios.get(`${backendUrl}/api/quiz/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.success) {
        // Ensure options each have id strings for React keys
        const normalized = data.quizzes.map(q => ({
          ...q,
          questions: q.questions.map(qq => ({
            ...qq,
            _id: qq._id?.toString() || crypto.randomUUID(),
            options: qq.options.map(op => ({
              text: op.text || "",
              isCorrect: !!op.isCorrect, // ✅ ensure correct flag preserved
              _id: op._id?.toString() || crypto.randomUUID(),
            })),
          })),
        }));
        setQuizzes(normalized);
      }
    } catch {
      toast.error("Failed to load evaluation archives");
    } finally {
      setLoadingQuizzes(false);
    }
  };

  useEffect(() => {
    if (tab === "manage") fetchQuizzes();
  }, [tab]);

  // ---------------------------
  // Add quiz handlers
  // ---------------------------
  const handleCreateQuiz = async (e) => {
    e.preventDefault();
    try {
      const course = courses.find((c) => c._id === form.courseId);
      if (!course) return toast.error("Invalid Archive Selection");

      const chapter = course.courseContent.find(
        (ch) => ch.chapterId === form.chapterId
      );
      if (!chapter) return toast.error("Invalid Nodal Selection");

      const qs = form.questionsText.trim().split(/\r?\n/).filter(Boolean);
      const ans = form.answersText.trim().split(/\r?\n/).filter(Boolean);

      const groupedOptions = form.optionsText
        .split(/optionforquiz/i)
        .map((block) =>
          block.trim().split(/\r?\n/).filter(Boolean)
        )
        .filter((arr) => arr.length > 0);

      if (qs.length !== ans.length) {
        return toast.error("Asymmetry detected: Questions/Answers mismatch");
      }

      const questions = qs.map((q, i) => {
        const opts = (groupedOptions[i] || []).map((op) => ({
          text: op.trim(),
          isCorrect: op.trim() === ans[i]?.trim(),
        }));
        if (!opts.some(o => o.isCorrect)) {
          if (opts.length) opts[0].isCorrect = true;
        }
        return { questionText: q.trim(), options: opts };
      });

      const token = await getToken();
      const { data } = await axios.post(
        `${backendUrl}/api/quiz/create`,
        {
          courseId: form.courseId,
          chapterId: form.chapterId,
          title: form.title,
          passPercentage: form.passPercentage,
          questions,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success("Evaluation Module Compiled");
        setForm({
          courseId: "",
          chapterId: "",
          title: "",
          passPercentage: 80,
          questionsText: "",
          optionsText: "",
          answersText: "",
        });
        if (tab === "manage") fetchQuizzes();
      } else {
        toast.error(data.message || "Compilation failed");
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  // ---------------------------
  // Manage: local edit helpers
  // ---------------------------
  const replaceQuizInState = (quizId, updater) => {
    setQuizzes((prev) =>
      prev.map((q) => (q._id === quizId ? updater({ ...q }) : q))
    );
  };

  const updateQuizField = (quizId, field, value) => {
    replaceQuizInState(quizId, (q) => {
      q[field] = value;
      return q;
    });
  };

  const addQuestion = (quizId) => {
    replaceQuizInState(quizId, (q) => {
      q.questions.push({
        _id: crypto.randomUUID(),
        questionText: "",
        options: [
          { _id: crypto.randomUUID(), text: "", isCorrect: true },
          { _id: crypto.randomUUID(), text: "", isCorrect: false },
        ],
      });
      return q;
    });
  };

  const removeQuestion = (quizId, questionId) => {
    replaceQuizInState(quizId, (q) => {
      q.questions = q.questions.filter((qq) => qq._id !== questionId);
      return q;
    });
  };

  const updateQuestionText = (quizId, questionId, value) => {
    replaceQuizInState(quizId, (q) => {
      q.questions = q.questions.map((qq) =>
        qq._id === questionId ? { ...qq, questionText: value } : qq
      );
      return q;
    });
  };

  const addOption = (quizId, questionId) => {
    replaceQuizInState(quizId, (q) => {
      q.questions = q.questions.map((qq) => {
        if (qq._id !== questionId) return qq;
        return {
          ...qq,
          options: [...qq.options, { _id: crypto.randomUUID(), text: "", isCorrect: false }],
        };
      });
      return q;
    });
  };

  const removeOption = (quizId, questionId, optionId) => {
    replaceQuizInState(quizId, (q) => {
      q.questions = q.questions.map((qq) => {
        if (qq._id !== questionId) return qq;
        const filtered = qq.options.filter((op) => op._id !== optionId);
        // Ensure at least one option remains & has a correct one
        if (filtered.length && !filtered.some(op => op.isCorrect)) {
          filtered[0].isCorrect = true;
        }
        return { ...qq, options: filtered };
      });
      return q;
    });
  };

  const updateOptionText = (quizId, questionId, optionId, value) => {
    replaceQuizInState(quizId, (q) => {
      q.questions = q.questions.map((qq) => {
        if (qq._id !== questionId) return qq;
        return {
          ...qq,
          options: qq.options.map((op) =>
            op._id === optionId ? { ...op, text: value } : op
          ),
        };
      });
      return q;
    });
  };

  const setCorrectOption = (quizId, questionId, optionId) => {
    replaceQuizInState(quizId, (q) => {
      q.questions = q.questions.map((qq) => {
        if (qq._id !== questionId) return qq;
        return {
          ...qq,
          options: qq.options.map((op) => ({
            ...op,
            isCorrect: op._id === optionId,
          })),
        };
      });
      return q;
    });
  };

  // ---------------------------
  // Save / Delete
  // ---------------------------
  const saveQuiz = async (quiz) => {
    try {
      setSavingQuizId(quiz._id);
      if (!quiz.title?.trim()) return toast.error("Title required");
      if (!quiz.questions?.length) return toast.error("Asymmetry: At least one question required");

      const payload = {
        title: quiz.title,
        passPercentage: Number(quiz.passPercentage),
        chapterId: quiz.chapterId,
        questions: quiz.questions.map((q) => ({
          questionText: q.questionText,
          options: q.options.map((o) => ({
            text: o.text,
            isCorrect: !!o.isCorrect,
          })),
        })),
      };

      const token = await getToken();
      const { data } = await axios.put(
        `${backendUrl}/api/quiz/${quiz._id}`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success("Module Updated");
        await fetchQuizzes();
      } else {
        toast.error(data.message || "Failed to update module");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingQuizId(null);
    }
  };

  const deleteQuiz = async (quizId) => {
    if (!window.confirm("Purge this evaluation archive?")) return;
    try {
      const token = await getToken();
      const { data } = await axios.delete(`${backendUrl}/api/quiz/${quizId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.success) {
        toast.success("Archive Purged");
        setQuizzes((prev) => prev.filter((q) => q._id !== quizId));
      } else {
        toast.error(data.message || "Purge failed");
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 max-w-7xl mx-auto space-y-8 md:space-y-12'>

      {/* 🚀 Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#D84040]/10 border border-[#D84040]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#D84040]">Evaluation_Terminal</span>
          </div>
          <div className="h-px flex-1 bg-black/5"></div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-4 md:gap-6">
            <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#1D1616] industrial-title">
              {tab === 'add' ? 'Factory_Initiation' : 'Archive_Management'}
            </h1>
          </div>

          <div className="flex items-center gap-2 p-1 bg-black/5 rounded-2xl w-full md:w-auto">
            {["add", "manage"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 md:flex-none px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tab === t ? 'bg-[#1D1616] text-white shadow-lg' : 'text-black/40 hover:text-black/60'
                  }`}
              >
                {t === "add" ? "Factory" : "Archives"}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 📟 Intelligence Stream */}
      <AnimatePresence mode="wait">
        {tab === "add" ? (
          <motion.form
            key="add"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onSubmit={handleCreateQuiz}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12"
          >
            {/* Left: Configuration */}
            <div className="space-y-6 md:space-y-8">
              <div className="bg-white/40 backdrop-blur-xl border border-black/5 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] space-y-6">
                <div className="flex items-center gap-2 mb-2">
                  <Cpu size={14} className="text-[#D84040]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black/40">Hardware_Config</span>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/60 ml-2">Target_Module</label>
                    <select
                      value={form.courseId}
                      onChange={(e) => setForm({ ...form, courseId: e.target.value, chapterId: "" })}
                      className="bg-[#F5F5F7] border border-black/5 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all appearance-none"
                      required
                    >
                      <option value="">Select_Archive</option>
                      {courses.map((c) => (
                        <option key={c._id} value={c._id}>{c.courseTitle}</option>
                      ))}
                    </select>
                  </div>

                  {form.courseId && (
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black/60 ml-2">Nodal_Access</label>
                      <select
                        value={form.chapterId}
                        onChange={(e) => setForm({ ...form, chapterId: e.target.value })}
                        className="bg-[#F5F5F7] border border-black/5 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all appearance-none"
                        required
                      >
                        <option value="">Choose_Node</option>
                        {courses.find((c) => c._id === form.courseId)?.courseContent.map((ch) => (
                          <option key={ch.chapterId} value={ch.chapterId}>{ch.chapterTitle}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2 flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black/60 ml-2">Factory_Title</label>
                      <input
                        type="text"
                        placeholder="Evaluation_ID"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        className="bg-[#F5F5F7] border border-black/5 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black/60 ml-2">Pass_Threshold</label>
                      <input
                        type="number"
                        min={1} max={100}
                        value={form.passPercentage}
                        onChange={(e) => setForm({ ...form, passPercentage: e.target.value })}
                        className="bg-[#F5F5F7] border border-black/5 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 md:pt-6">
                  <button type="submit" className="group w-full py-4 md:py-5 bg-[#1D1616] text-white rounded-2xl text-[10px] md:text-[11px] font-black uppercase tracking-widest md:tracking-[0.3em] hover:bg-[#D84040] transition-all shadow-xl hover:shadow-[#D84040]/20 active:scale-95">
                    Initiate_Factory_Loop
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Bulk Input */}
            <div className="space-y-6 md:space-y-8">
              <div className="bg-white/40 backdrop-blur-xl border border-black/5 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] space-y-6">
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="text-[#D84040]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black/40">Source_Registry</span>
                </div>

                <div className="space-y-5 md:space-y-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/60 ml-2">Query_Stream (One per line)</label>
                    <textarea
                      placeholder="Evaluation_Stream_Data..."
                      value={form.questionsText}
                      onChange={(e) => setForm({ ...form, questionsText: e.target.value })}
                      className="bg-[#F5F5F7] border border-black/5 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all h-28 md:h-32 resize-none"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/60 ml-2">Logic_Key (Correct answers)</label>
                    <textarea
                      placeholder="Encryption_Keys..."
                      value={form.answersText}
                      onChange={(e) => setForm({ ...form, answersText: e.target.value })}
                      className="bg-[#F5F5F7] border border-black/5 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all h-28 md:h-32 resize-none"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black/60 ml-2 uppercase">Option_Groups ('optionforquiz' separator)</label>
                    <textarea
                      placeholder="Permutation_Sets..."
                      value={form.optionsText}
                      onChange={(e) => setForm({ ...form, optionsText: e.target.value })}
                      className="bg-[#F5F5F7] border border-black/5 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all h-36 md:h-40 resize-none"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="manage"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8 md:space-y-12"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Archive size={16} className="text-[#D84040]" />
                <h2 className="text-xl font-black italic uppercase tracking-tighter text-[#1D1616]">Registry_Archives</h2>
              </div>
              <button
                onClick={fetchQuizzes}
                className="group flex items-center justify-center gap-2 px-6 py-3 bg-black/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-black/40 hover:bg-[#1D1616] hover:text-white transition-all w-full sm:w-auto"
              >
                <RefreshCw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
                Resync_Archives
              </button>
            </div>

            {loadingQuizzes ? (
              <div className="p-12 md:p-24 text-center space-y-4">
                <div className="w-12 h-12 border-4 border-[#D84040]/10 border-t-[#D84040] rounded-full animate-spin mx-auto"></div>
                <p className="text-[11px] font-black uppercase tracking-[0.5em] text-black/20 italic">Decoding_Archives...</p>
              </div>
            ) : quizzes.length === 0 ? (
              <div className="p-12 md:p-24 text-center space-y-4 bg-white/40 border border-black/5 rounded-[2rem] md:rounded-[2.5rem]">
                <Layers size={40} className="mx-auto text-black/10 animate-pulse" />
                <p className="text-[11px] font-black uppercase tracking-[0.5em] text-black/20 italic">No_Evaluations_Logged</p>
              </div>
            ) : (
              <div className="space-y-6 md:space-y-8">
                {quizzes.map((quiz, qi) => (
                  <motion.div
                    key={quiz._id}
                    className="bg-white border border-black/5 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-sm hover:shadow-xl hover:shadow-[#D84040]/5 transition-all duration-500"
                  >
                    {/* Quiz Unit Header */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 md:pb-8 border-b border-black/5 mb-6 md:mb-8">
                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-[#D84040] truncate">{quiz?.courseId?.courseTitle || "SYS_ROOT"}</span>
                        </div>
                        <input
                          className="w-full text-xl md:text-2xl font-black italic uppercase tracking-tight text-[#1D1616] bg-transparent outline-none focus:text-[#D84040] transition-colors truncate"
                          value={quiz.title}
                          onChange={(e) => updateQuizField(quiz._id, "title", e.target.value)}
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-3 px-4 py-2 bg-[#F5F5F7] rounded-xl border border-black/5">
                          <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-black/40">Threshold_</span>
                          <input
                            type="number"
                            min={1} max={100}
                            value={quiz.passPercentage}
                            onChange={(e) => updateQuizField(quiz._id, "passPercentage", e.target.value)}
                            className="w-10 md:w-12 bg-transparent text-xs font-black text-[#1D1616] outline-none"
                          />
                          <span className="text-[10px] font-black text-black/40">%</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => saveQuiz(quiz)}
                            disabled={savingQuizId === quiz._id}
                            className="p-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all disabled:opacity-50"
                          >
                            {savingQuizId === quiz._id ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                          </button>

                          <button
                            onClick={() => deleteQuiz(quiz._id)}
                            className="p-3 bg-[#D84040]/5 text-[#D84040] rounded-xl hover:bg-[#D84040] hover:text-white transition-all border border-[#D84040]/10"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Questions Stream */}
                    <div className="space-y-6 md:space-y-8">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <BookOpen size={14} className="text-black/30" />
                          <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] text-black/30">Node_Stream</span>
                        </div>
                        <button
                          onClick={() => addQuestion(quiz._id)}
                          className="flex items-center gap-2 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-[#D84040] hover:tracking-[0.2em] transition-all"
                        >
                          <Plus size={14} /> Add_Query
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:gap-6">
                        {quiz.questions.map((q) => (
                          <div key={q._id} className="relative bg-black/[0.02] border border-black/5 rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-6 space-y-4 md:space-y-6">
                            <div className="flex items-start gap-4">
                              <div className="flex-1 min-w-0">
                                <input
                                  className="w-full text-xs md:text-sm font-black italic uppercase tracking-tight text-[#1D1616] bg-transparent outline-none focus:text-[#D84040] transition-colors"
                                  placeholder="Node_Query_Data..."
                                  value={q.questionText}
                                  onChange={(e) => updateQuestionText(quiz._id, q._id, e.target.value)}
                                />

                                {/* Options Block */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 md:mt-6">
                                  {q.options.map((op) => (
                                    <div key={op._id} className="group/opt flex items-center gap-2">
                                      <button
                                        onClick={() => setCorrectOption(quiz._id, q._id, op._id)}
                                        className={`p-2 rounded-lg transition-all border shrink-0 ${op.isCorrect ? 'bg-green-500 border-green-500 text-white shadow-lg' : 'bg-white border-black/5 text-black/10 hover:text-black/30'
                                          }`}
                                      >
                                        <CheckCircle2 size={14} />
                                      </button>
                                      <input
                                        className="flex-1 bg-white border border-black/5 rounded-xl px-3 md:px-4 py-2 text-[10px] md:text-[11px] font-bold text-[#1D1616] min-w-0 outline-none focus:border-[#D84040]/30 transition-all"
                                        placeholder="Variant..."
                                        value={op.text}
                                        onChange={(e) => updateOptionText(quiz._id, q._id, op._id, e.target.value)}
                                      />
                                      <button
                                        onClick={() => removeOption(quiz._id, q._id, op._id)}
                                        className="p-2 text-black/10 hover:text-[#D84040] transition-colors shrink-0"
                                      >
                                        <X size={14} />
                                      </button>
                                    </div>
                                  ))}
                                  <button
                                    onClick={() => addOption(quiz._id, q._id)}
                                    className="flex items-center justify-center p-2 border border-dashed border-black/10 rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest text-black/20 hover:border-[#D84040]/30 hover:text-[#D84040] transition-all"
                                  >
                                    <Plus size={12} className="mr-2" /> Add_Variation
                                  </button>
                                </div>
                              </div>

                              <button
                                onClick={() => removeQuestion(quiz._id, q._id)}
                                className="p-2 text-black/10 hover:text-[#D84040] transition-colors shrink-0"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManageQuiz;
