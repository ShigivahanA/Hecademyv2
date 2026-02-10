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
        toast.error("Failed to load courses");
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
      toast.error("Failed to load quizzes");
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
      if (!course) return toast.error("Invalid course selected");

      const chapter = course.courseContent.find(
        (ch) => ch.chapterId === form.chapterId
      );
      if (!chapter) return toast.error("Invalid chapter selected");

      const qs = form.questionsText.trim().split(/\r?\n/).filter(Boolean);
      const ans = form.answersText.trim().split(/\r?\n/).filter(Boolean);

      const groupedOptions = form.optionsText
        .split(/optionforquiz/i)
        .map((block) =>
          block.trim().split(/\r?\n/).filter(Boolean)
        )
        .filter((arr) => arr.length > 0);

      if (qs.length !== ans.length) {
        return toast.error("Mismatch: Number of questions and answers should be the same");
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
        toast.success("Test created successfully");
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
        toast.error(data.message || "Creation failed");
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
      if (!quiz.questions?.length) return toast.error("At least one question is required");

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
        toast.success("Test updated successfully");
        await fetchQuizzes();
      } else {
        toast.error(data.message || "Failed to update test");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingQuizId(null);
    }
  };

  const deleteQuiz = async (quizId) => {
    if (!window.confirm("Delete this test?")) return;
    try {
      const token = await getToken();
      const { data } = await axios.delete(`${backendUrl}/api/quiz/${quizId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.success) {
        toast.success("Test deleted");
        setQuizzes((prev) => prev.filter((q) => q._id !== quizId));
      } else {
        toast.error(data.message || "Delete failed");
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 max-w-7xl mx-auto space-y-8 md:space-y-12 bg-white'>

      {/* 🚀 Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#4B87F8]/10 border border-[#4B87F8]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Questions Center</span>
          </div>
          <div className="h-px flex-1 bg-[#4B87F8]/5"></div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-4 md:gap-6">
            <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#4B87F8] industrial-title">
              {tab === 'add' ? 'Create New Test' : 'Organize Tests'}
            </h1>
          </div>

          <div className="flex items-center gap-2 p-1 bg-[#4B87F8]/5 rounded-2xl w-full md:w-auto">
            {["add", "manage"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 md:flex-none px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tab === t ? 'bg-[#4B87F8] text-white shadow-lg' : 'text-[#4B87F8]/40 hover:text-[#4B87F8]/60'
                  }`}
              >
                {t === "add" ? "New" : "Manage"}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* System View */}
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
            {/* Left: Base Info */}
            <div className="space-y-6 md:space-y-8">
              <div className="bg-white border-4 border-[#B0E0E6]/20 p-6 md:p-8 rounded-[2.5rem] md:rounded-[3rem] space-y-6 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Cpu size={14} className="text-[#FFD700]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/40">Base Info</span>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/60 ml-2">Choose Course</label>
                    <select
                      value={form.courseId}
                      onChange={(e) => setForm({ ...form, courseId: e.target.value, chapterId: "" })}
                      className="bg-[#B0E0E6]/5 border border-[#4B87F8]/10 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#4B87F8]/30 transition-all appearance-none text-[#4B87F8]"
                      required
                    >
                      <option value="">Select Course</option>
                      {courses.map((c) => (
                        <option key={c._id} value={c._id}>{c.courseTitle}</option>
                      ))}
                    </select>
                  </div>

                  {form.courseId && (
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/60 ml-2">Choose Chapter</label>
                      <select
                        value={form.chapterId}
                        onChange={(e) => setForm({ ...form, chapterId: e.target.value })}
                        className="bg-[#B0E0E6]/5 border border-[#4B87F8]/10 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#4B87F8]/30 transition-all appearance-none text-[#4B87F8]"
                        required
                      >
                        <option value="">Select Chapter</option>
                        {courses.find((c) => c._id === form.courseId)?.courseContent.map((ch) => (
                          <option key={ch.chapterId} value={ch.chapterId}>{ch.chapterTitle}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2 flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/60 ml-2">Test Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Basics Quiz"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        className="bg-[#B0E0E6]/5 border border-[#4B87F8]/10 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#4B87F8]/30 transition-all text-[#4B87F8]"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/60 ml-2">Pass Mark (%)</label>
                      <input
                        type="number"
                        min={1} max={100}
                        value={form.passPercentage}
                        onChange={(e) => setForm({ ...form, passPercentage: e.target.value })}
                        className="bg-[#B0E0E6]/5 border border-[#4B87F8]/10 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#4B87F8]/30 transition-all text-[#4B87F8]"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 md:pt-6">
                  <button type="submit" className="group w-full py-4 md:py-5 bg-[#4B87F8] text-white rounded-2xl text-[10px] md:text-[11px] font-black uppercase tracking-widest md:tracking-[0.3em] hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all shadow-xl hover:shadow-[#B0E0E6]/20 active:scale-95 border-2 border-transparent hover:border-white">
                    Create New Test
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Question Details */}
            <div className="space-y-6 md:space-y-8">
              <div className="bg-white border-4 border-[#B0E0E6]/20 p-6 md:p-8 rounded-[2.5rem] md:rounded-[3rem] space-y-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="text-[#FFD700]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/40">Add Multiple Questions</span>
                </div>

                <div className="space-y-5 md:space-y-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/60 ml-2">Questions (One per line)</label>
                    <textarea
                      placeholder="Type your questions..."
                      value={form.questionsText}
                      onChange={(e) => setForm({ ...form, questionsText: e.target.value })}
                      className="bg-[#B0E0E6]/5 border border-[#4B87F8]/10 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#4B87F8]/30 transition-all h-28 md:h-32 resize-none text-[#4B87F8]"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/60 ml-2">Correct Choices (One per line)</label>
                    <textarea
                      placeholder="Type correct answers..."
                      value={form.answersText}
                      onChange={(e) => setForm({ ...form, answersText: e.target.value })}
                      className="bg-[#B0E0E6]/5 border border-[#4B87F8]/10 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#4B87F8]/30 transition-all h-28 md:h-32 resize-none text-[#4B87F8]"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/60 ml-2 uppercase">All Options (Use 'optionforquiz' and separate by line)</label>
                    <textarea
                      placeholder="Type all choices..."
                      value={form.optionsText}
                      onChange={(e) => setForm({ ...form, optionsText: e.target.value })}
                      className="bg-[#B0E0E6]/5 border border-[#4B87F8]/10 rounded-2xl px-5 py-4 text-xs font-black italic tracking-tight outline-none focus:border-[#4B87F8]/30 transition-all h-36 md:h-40 resize-none text-[#4B87F8]"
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
                <Archive size={16} className="text-[#FFD700]" />
                <h2 className="text-xl font-black italic uppercase tracking-tighter text-[#4B87F8]">Organize Tests</h2>
              </div>
              <button
                onClick={fetchQuizzes}
                className="group flex items-center justify-center gap-2 px-6 py-3 bg-[#4B87F8]/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40 hover:bg-[#4B87F8] hover:text-white transition-all w-full sm:w-auto"
              >
                <RefreshCw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
                Reload
              </button>
            </div>

            {loadingQuizzes ? (
              <div className="p-12 md:p-24 text-center space-y-4">
                <div className="w-12 h-12 border-4 border-[#4B87F8]/10 border-t-[#4B87F8] rounded-full animate-spin mx-auto"></div>
                <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[#4B87F8]/20 italic">Loading tests...</p>
              </div>
            ) : quizzes.length === 0 ? (
              <div className="p-12 md:p-24 text-center space-y-4 bg-white border-4 border-[#B0E0E6]/20 rounded-[3rem]">
                <Layers size={40} className="mx-auto text-[#4B87F8]/10 animate-pulse" />
                <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[#4B87F8]/20 italic">No tests found</p>
              </div>
            ) : (
              <div className="space-y-6 md:space-y-8">
                {quizzes.map((quiz, qi) => (
                  <motion.div
                    key={quiz._id}
                    className="bg-white border-4 border-[#B0E0E6]/20 p-6 md:p-8 rounded-[2.5rem] md:rounded-[3.5rem] shadow-sm hover:shadow-xl hover:shadow-[#4B87F8]/5 transition-all duration-500"
                  >
                    {/* Test Header */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 md:pb-8 border-b border-[#4B87F8]/5 mb-6 md:mb-8">
                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-[#FFD700] truncate">{quiz?.courseId?.courseTitle || "System"}</span>
                        </div>
                        <input
                          className="w-full text-xl md:text-2xl font-black italic uppercase tracking-tight text-[#4B87F8] bg-transparent outline-none focus:text-[#FFD700] transition-colors truncate"
                          value={quiz.title}
                          onChange={(e) => updateQuizField(quiz._id, "title", e.target.value)}
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-3 px-4 py-2 bg-[#B0E0E6]/10 rounded-xl border border-[#4B87F8]/5">
                          <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">Pass Mark</span>
                          <input
                            type="number"
                            min={1} max={100}
                            value={quiz.passPercentage}
                            onChange={(e) => updateQuizField(quiz._id, "passPercentage", e.target.value)}
                            className="w-10 md:w-12 bg-transparent text-xs font-black text-[#4B87F8] outline-none"
                          />
                          <span className="text-[10px] font-black text-[#4B87F8]/40">%</span>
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
                            className="p-3 bg-[#FFD700]/5 text-[#FFD700] rounded-xl hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all border border-[#FFD700]/10"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Question List */}
                    <div className="space-y-6 md:space-y-8">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <BookOpen size={14} className="text-[#4B87F8]/30" />
                          <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] text-[#4B87F8]/30">All Questions</span>
                        </div>
                        <button
                          onClick={() => addQuestion(quiz._id)}
                          className="flex items-center gap-2 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-[#4B87F8] hover:text-[#FFD700] transition-all"
                        >
                          <Plus size={14} /> Add Question
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:gap-6">
                        {quiz.questions.map((q) => (
                          <div key={q._id} className="relative bg-[#B0E0E6]/5 border border-[#4B87F8]/5 rounded-[2rem] md:rounded-[2.5rem] p-5 md:p-6 space-y-4 md:space-y-6">
                            <div className="flex items-start gap-4">
                              <div className="flex-1 min-w-0">
                                <input
                                  className="w-full text-xs md:text-sm font-black italic uppercase tracking-tight text-[#4B87F8] bg-transparent outline-none focus:text-[#FFD700] transition-colors"
                                  placeholder="Type question here..."
                                  value={q.questionText}
                                  onChange={(e) => updateQuestionText(quiz._id, q._id, e.target.value)}
                                />

                                {/* Options Block */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 md:mt-6">
                                  {q.options.map((op) => (
                                    <div key={op._id} className="group/opt flex items-center gap-2">
                                      <button
                                        onClick={() => setCorrectOption(quiz._id, q._id, op._id)}
                                        className={`p-2 rounded-lg transition-all border shrink-0 ${op.isCorrect ? 'bg-green-500 border-green-500 text-white shadow-lg' : 'bg-white border-[#4B87F8]/10 text-[#4B87F8]/10 hover:text-[#4B87F8]/30'
                                          }`}
                                      >
                                        <CheckCircle2 size={14} />
                                      </button>
                                      <input
                                        className="flex-1 bg-white border border-[#4B87F8]/10 rounded-xl px-3 md:px-4 py-2 text-[10px] md:text-[11px] font-bold text-[#4B87F8] min-w-0 outline-none focus:border-[#4B87F8]/30 transition-all"
                                        placeholder="Option text..."
                                        value={op.text}
                                        onChange={(e) => updateOptionText(quiz._id, q._id, op._id, e.target.value)}
                                      />
                                      <button
                                        onClick={() => removeOption(quiz._id, q._id, op._id)}
                                        className="p-2 text-[#4B87F8]/10 hover:text-[#FFD700] transition-colors shrink-0"
                                      >
                                        <X size={14} />
                                      </button>
                                    </div>
                                  ))}
                                  <button
                                    onClick={() => addOption(quiz._id, q._id)}
                                    className="flex items-center justify-center p-2 border border-dashed border-[#4B87F8]/20 rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/20 hover:border-[#4B87F8]/40 hover:text-[#4B87F8] transition-all"
                                  >
                                    <Plus size={12} className="mr-2" /> Add Option
                                  </button>
                                </div>
                              </div>

                              <button
                                onClick={() => removeQuestion(quiz._id, q._id)}
                                className="p-2 text-[#4B87F8]/10 hover:text-[#FFD700] transition-colors shrink-0"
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

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(75, 135, 248, 0.1); border-radius: 99px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 215, 0, 0.2); }
      `}</style>
    </div>
  );
};

export default ManageQuiz;
