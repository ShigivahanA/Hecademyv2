import React, { useContext, useEffect, useRef, useState } from "react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import { toast } from "../../context/ToastContext";
import {
  Edit3,
  Eye,
  EyeOff,
  Loader2,
  X,
  Trash2,
  ShieldCheck,
  Activity,
  Terminal,
  Layers,
  Plus,
  ChevronDown,
  ChevronUp,
  Archive,
  Cpu,
  Zap,
  Globe,
  Settings,
  Lock,
  Unlock,
  PlayCircle,
  Clock,
  ArrowLeft,
  Upload
} from "lucide-react";
import { assets } from "../../assets/assets";
import Quill from "quill";
import uniqid from "uniqid";
import { motion, AnimatePresence } from "framer-motion";

const ManageCourse = () => {
  const { backendUrl, getToken } = useContext(AppContext);
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const editorRef = useRef(null);
  const quillRef = useRef(null);
  const [imageFile, setImageFile] = useState(null);
  const [editingLecture, setEditingLecture] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // --- Responsive sidebar hide on edit ---
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) {
      const sidebar = document.querySelector(".educator-sidebar");
      if (sidebar) sidebar.style.display = selectedCourse ? "none" : "block";
    }
  }, [selectedCourse, isMobile]);

  // --- Lecture update logic ---
  const handleLectureUpdate = () => {
    if (!editingLecture) return;

    const { chapterId, lecture } = editingLecture;
    const updated = selectedCourse.courseContent.map((ch) => {
      if (ch.chapterId === chapterId) {
        ch.chapterContent = ch.chapterContent.map((lec) =>
          lec.lectureId === lecture.lectureId ? lecture : lec
        );
      }
      return ch;
    });

    setSelectedCourse({ ...selectedCourse, courseContent: updated });
    setEditingLecture(null);
    toast.success("Nodal Stream Updated");
  };

  // --- Fetch educator courses ---
  const fetchCourses = async () => {
    try {
      setLoading(true);
      const token = await getToken();
      const { data } = await axios.get(`${backendUrl}/api/educator/courses`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      data.success ? setCourses(data.courses) : toast.error(data.message);
    } catch {
      toast.error("Archive Access Failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // --- Publish toggle ---
  const toggleVisibility = async (id) => {
    try {
      const token = await getToken();
      const { data } = await axios.patch(
        `${backendUrl}/api/educator/toggle-visibility/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (data.success) {
        toast.success(data.message);
        setCourses((prev) =>
          prev.map((c) =>
            c._id === id ? { ...c, isPublished: data.isPublished } : c
          )
        );
      } else toast.error(data.message);
    } catch {
      toast.error("Visibility Override Failed");
    }
  };

  // --- Initialize Quill ---
  useEffect(() => {
    if (selectedCourse && editorRef.current && !quillRef.current) {
      quillRef.current = new Quill(editorRef.current, { theme: "snow" });
      quillRef.current.root.innerHTML = selectedCourse.courseDescription || "";
    }
  }, [selectedCourse]);

  // --- Add/Remove chapter or lecture ---
  const handleChapter = (action, chapterId) => {
    if (action === "add") {
      const title = prompt("Enter Module Name:");
      if (!title) return;
      const newChap = {
        chapterId: uniqid(),
        chapterTitle: title,
        chapterOrder: selectedCourse.courseContent.length + 1,
        chapterContent: [],
      };
      setSelectedCourse({
        ...selectedCourse,
        courseContent: [...selectedCourse.courseContent, newChap],
      });
    } else if (action === "remove") {
      setSelectedCourse({
        ...selectedCourse,
        courseContent: selectedCourse.courseContent.filter(
          (ch) => ch.chapterId !== chapterId
        ),
      });
    }
  };

  const handleLecture = (chapterId, action, lectureIndex) => {
    const updated = selectedCourse.courseContent.map((ch) => {
      if (ch.chapterId === chapterId) {
        if (action === "add") {
          const title = prompt("Stream Identity:");
          const url = prompt("Node Link URL:");
          const duration = prompt("Duration (MS):");
          ch.chapterContent.push({
            lectureId: uniqid(),
            lectureTitle: title,
            lectureUrl: url,
            lectureDuration: Number(duration) || 0,
            isPreviewFree: false,
            lectureOrder: ch.chapterContent.length + 1,
          });
        } else if (action === "remove") {
          ch.chapterContent.splice(lectureIndex, 1);
        }
      }
      return ch;
    });
    setSelectedCourse({ ...selectedCourse, courseContent: updated });
  };

  // --- Save whole course ---
  const handleSave = async () => {
    try {
      setSaving(true);
      const token = await getToken();

      const updatedData = {
        ...selectedCourse,
        courseDescription: quillRef.current.root.innerHTML,
      };

      const formData = new FormData();
      formData.append("courseData", JSON.stringify(updatedData));
      if (imageFile) formData.append("image", imageFile);

      const { data } = await axios.put(
        `${backendUrl}/api/educator/update-course/${selectedCourse._id}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success("Archives Synchronized Successfully");
        setSelectedCourse(null);
        quillRef.current = null;
        setImageFile(null);
        fetchCourses();
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return (
      <div className='min-h-screen flex items-center justify-center bg-[#F5F5F7]'>
        <div className='flex flex-col items-center gap-4'>
          <div className="w-12 h-12 border-4 border-[#D84040]/10 border-t-[#D84040] rounded-full animate-spin"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black/20 italic">Accessing_Encrypted_Archives...</span>
        </div>
      </div>
    );

  return (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 max-w-7xl mx-auto space-y-8 md:space-y-12'>

      {/* 🚀 Header: Dynamic Title based on state */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#D84040]/10 border border-[#D84040]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#D84040]">
              {selectedCourse ? "Archive_Override" : "Registry_Control"}
            </span>
          </div>
          <div className="h-px flex-1 bg-black/5"></div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-4 md:gap-6">
            {selectedCourse && (
              <button
                onClick={() => { setSelectedCourse(null); quillRef.current = null; }}
                className="p-3 bg-black/5 rounded-2xl hover:bg-[#1D1616] hover:text-white transition-all duration-500"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#1D1616] industrial-title">
              {selectedCourse ? "Intelligence_Sync" : "Archive_Repository"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[9px] font-black uppercase tracking-widest text-green-600">Archives Live</span>
            </div>
            {!selectedCourse && <span className="text-[10px] font-black uppercase tracking-[0.2em] text-black/30">Node_ID: 0x{uniqid().slice(-4).toUpperCase()}</span>}
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {!selectedCourse ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {courses.map((course, i) => (
              <motion.div
                key={course._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group relative bg-white border border-black/5 p-5 md:p-6 rounded-[2rem] md:rounded-[2.5rem] shadow-sm hover:shadow-xl hover:shadow-[#D84040]/5 transition-all duration-500 overflow-hidden"
              >
                <div className="relative z-10 space-y-4 md:space-y-5">
                  <div className="relative aspect-video rounded-2xl md:rounded-3xl overflow-hidden border border-black/5">
                    <img
                      src={course.courseThumbnail}
                      alt={course.courseTitle}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute top-3 right-3">
                      <div className={`px-2 py-1 bg-white/90 backdrop-blur-md rounded-full shadow-sm border border-black/5 flex items-center gap-1.5`}>
                        <div className={`w-1 h-1 rounded-full ${course.isPublished ? 'bg-green-500' : 'bg-red-500'}`}></div>
                        <span className="text-[7px] font-black uppercase tracking-widest text-black/60">
                          {course.isPublished ? "SDR_Live" : "SDR_Off"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-lg md:text-xl font-black italic uppercase tracking-tighter text-[#1D1616] truncate">
                      {course.courseTitle}
                    </h2>
                    <p className="text-[9px] md:text-[10px] font-bold text-black/30 uppercase tracking-widest truncate">
                      Ref_ID: 0x{course._id.slice(-6).toUpperCase()}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-black/5">
                    <div className="flex flex-col">
                      <span className="text-[10px] md:text-[11px] font-black text-[#1D1616]">₹{course.coursePrice}</span>
                      <span className="text-[7px] md:text-[8px] font-bold text-black/20 uppercase tracking-widest">Global_Yield</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleVisibility(course._id)}
                        className="p-2 md:p-3 bg-black/5 rounded-xl md:rounded-2xl text-black/40 hover:text-[#D84040] hover:bg-black/10 transition-all shrink-0"
                      >
                        {course.isPublished ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                      <button
                        onClick={() => setSelectedCourse(course)}
                        className="px-4 md:px-6 py-2 bg-[#1D1616] text-white rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-widest hover:bg-[#D84040] transition-all whitespace-nowrap"
                      >
                        Override
                      </button>
                    </div>
                  </div>
                </div>
                {/* Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,#D8404005,transparent)] rounded-full"></div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="edit"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8 md:space-y-10"
          >
            {/* ---- Edit Course Terminal ---- */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
              {/* Left: Metadata */}
              <div className="space-y-6">
                <div className="group relative">
                  <label className="flex items-center gap-2 mb-2">
                    <Terminal size={12} className="text-[#D84040]" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-black/40">ARCHIVE_IDENTITY</span>
                  </label>
                  <input
                    type="text"
                    value={selectedCourse.courseTitle}
                    onChange={(e) => setSelectedCourse({ ...selectedCourse, courseTitle: e.target.value })}
                    className="w-full bg-white border border-black/5 rounded-xl md:rounded-2xl p-4 md:p-5 text-sm font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all"
                  />
                </div>

                <div className="group relative">
                  <label className="flex items-center gap-2 mb-2">
                    <Layers size={12} className="text-[#D84040]" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-black/40">TACTICAL_SYNOPSIS</span>
                  </label>
                  <div className="bg-white border border-black/5 rounded-[1.5rem] md:rounded-[2.5rem] p-3 md:p-4">
                    <div ref={editorRef} className="quill-editor-custom h-48 sm:h-64 lg:h-48"></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div className="group relative">
                    <label className="flex items-center gap-2 mb-2">
                      <Activity size={12} className="text-[#D84040]" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-black/40">THREAT_LEVEL</span>
                    </label>
                    <select
                      value={selectedCourse.difficulty}
                      onChange={(e) => setSelectedCourse({ ...selectedCourse, difficulty: e.target.value })}
                      className="w-full bg-white border border-black/5 rounded-xl md:rounded-2xl p-4 md:p-5 text-sm font-black italic tracking-tight outline-none focus:border-[#D84040]/30 appearance-none"
                    >
                      <option value="beginner">ROOKIE_BN</option>
                      <option value="intermediate">OPERATIVE_IT</option>
                      <option value="advanced">ELITE_AD</option>
                    </select>
                  </div>

                  <div className="group relative">
                    <label className="flex items-center gap-2 mb-2">
                      <Globe size={12} className="text-[#D84040]" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-black/40">SYNC_STATUS</span>
                    </label>
                    <div className="w-full bg-black/5 border border-black/5 rounded-xl md:rounded-2xl p-4 md:p-5 h-[54px] md:h-[62px] flex items-center justify-between">
                      <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-black/30">
                        {selectedCourse.isPublished ? "Broadcasting" : "Offline"}
                      </span>
                      <div className={`w-2 h-2 rounded-full ${selectedCourse.isPublished ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Media & Structure */}
              <div className="space-y-8">
                <div className="group relative">
                  <label className="flex items-center gap-2 mb-2">
                    <Zap size={12} className="text-[#D84040]" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-black/40">VISUAL_THUMBNAIL</span>
                  </label>
                  <label className="relative cursor-pointer group/upload block">
                    <div className="w-full aspect-video bg-white border-2 border-dashed border-black/5 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden group-hover/upload:border-[#D84040]/20 transition-all shadow-sm">
                      <img
                        src={imageFile ? URL.createObjectURL(imageFile) : selectedCourse.courseThumbnail}
                        alt="thumbnail"
                        className="w-full h-full object-cover grayscale group-hover/upload:grayscale-0 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/upload:opacity-100 flex flex-col items-center justify-center gap-2 transition-all">
                        <Upload size={24} className="text-white md:hidden" />
                        <Upload size={32} className="text-white hidden md:block" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-white">Override_Image</span>
                      </div>
                    </div>
                    <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} hidden />
                  </label>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2">
                      <Cpu size={12} className="text-[#D84040]" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-black/40">NODAL_ARCHIVES</span>
                    </label>
                    <button
                      onClick={() => handleChapter("add")}
                      className="flex items-center gap-2 px-3 md:px-4 py-2 bg-[#D84040]/10 border border-[#D84040]/20 rounded-xl hover:bg-[#D84040] hover:text-white transition-all group/addNode"
                    >
                      <Plus size={14} />
                      <span className="text-[9px] font-black uppercase tracking-widest">New Node</span>
                    </button>
                  </div>

                  <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar pr-2 min-h-[100px]">
                    {selectedCourse.courseContent?.map((ch, idx) => (
                      <div key={ch.chapterId} className="bg-white border border-black/5 rounded-2xl md:rounded-3xl p-4 md:p-5 space-y-4 group/chap">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3 md:gap-4 min-w-0">
                            <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-black/5 flex items-center justify-center text-[9px] md:text-[10px] font-black text-[#D84040] shrink-0">
                              {(idx + 1).toString().padStart(2, '0')}
                            </div>
                            <span className="text-xs md:text-sm font-black italic tracking-tight text-[#1D1616] truncate">{ch.chapterTitle}</span>
                          </div>
                          <button onClick={() => handleChapter("remove", ch.chapterId)} className="p-2 text-black/10 hover:text-[#D84040] transition-colors shrink-0">
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="space-y-2 pl-6 md:pl-12 border-l border-black/5">
                          {ch.chapterContent?.map((lec, i) => (
                            <div key={lec.lectureId} className="flex items-center justify-between gap-4 group/lec">
                              <div className="flex flex-col min-w-0">
                                <span className="text-[11px] font-bold text-[#1D1616] truncate">{lec.lectureTitle}</span>
                                <span className="text-[7px] md:text-[8px] font-black uppercase tracking-widest text-black/20 italic truncate">{lec.lectureDuration}M • {lec.isPreviewFree ? "Unlocked" : "Encrypted"}</span>
                              </div>
                              <div className="flex gap-1 md:gap-2 shrink-0">
                                <button onClick={() => setEditingLecture({ chapterId: ch.chapterId, lecture: lec })} className="p-1.5 text-black/10 hover:text-blue-500 transition-colors">
                                  <Edit3 size={14} />
                                </button>
                                <button onClick={() => handleLecture(ch.chapterId, "remove", i)} className="p-1.5 text-black/10 hover:text-[#D84040] transition-colors">
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                          ))}
                          <button
                            onClick={() => handleLecture(ch.chapterId, "add")}
                            className="text-[9px] font-black uppercase tracking-[0.2em] text-black/20 hover:text-[#D84040] transition-colors pt-2 block text-left"
                          >
                            + Add_Stream
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* --- Save / Cancel Terminal --- */}
            <div className="pt-8 md:pt-10 flex flex-col md:flex-row items-center gap-6 md:gap-8 border-t border-black/5">
              <div className="flex-1 space-y-1 text-center md:text-left">
                <span className="text-[10px] font-black text-[#D84040] uppercase tracking-[0.4em]">Ready_For_Synchronization</span>
                <p className="text-[10px] md:text-[11px] font-bold text-black/20 uppercase tracking-widest leading-relaxed italic break-words-industrial">Archives will be globally updated upon confirmation.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <button
                  onClick={() => { setSelectedCourse(null); quillRef.current = null; }}
                  className="px-8 py-4 md:py-5 bg-black/5 rounded-[1.5rem] md:rounded-[2rem] text-[9px] md:text-[10px] font-black uppercase tracking-widest text-black/40 hover:bg-black/10 transition-all"
                >
                  Abort_Sync
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="relative group px-10 py-4 md:py-5 bg-[#1D1616] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-2xl hover:shadow-[#D84040]/10 transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#D84040] to-[#1D1616] translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                  <div className="relative z-10 flex items-center justify-center gap-3">
                    {saving ? <Loader2 className="animate-spin text-white" size={18} /> : <ShieldCheck size={18} className="text-[#D84040] group-hover:text-white transition-colors" />}
                    <span className="text-xs md:text-sm font-black italic uppercase tracking-widest text-white whitespace-nowrap">
                      {saving ? "Synchronizing..." : "Confirm_Override"}
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* --- Edit Lecture Popup --- */}
            <AnimatePresence>
              {editingLecture && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setEditingLecture(null)}
                    className="absolute inset-0 bg-[#1D1616]/60 backdrop-blur-md"
                  ></motion.div>

                  <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 30 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 30 }}
                    className="relative w-full max-w-lg bg-white border border-black/5 rounded-[2.5rem] shadow-2xl overflow-hidden p-6 md:p-12"
                  >
                    <button onClick={() => setEditingLecture(null)} className="absolute top-6 right-6 md:top-8 md:right-8 p-2 text-black/20 hover:text-[#D84040] transition-colors">
                      <X size={20} />
                    </button>

                    <div className="space-y-6 md:space-y-8">
                      <header className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Settings size={12} className="text-[#D84040]" />
                          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black/40">Edit_Stream</span>
                        </div>
                        <h2 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter text-[#1D1616]">Stream_Configuration</h2>
                      </header>

                      <div className="space-y-4 md:space-y-6">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-black/30 uppercase tracking-widest ml-1">Identity</label>
                          <input
                            type="text"
                            value={editingLecture.lecture.lectureTitle}
                            onChange={(e) => setEditingLecture({ ...editingLecture, lecture: { ...editingLecture.lecture, lectureTitle: e.target.value } })}
                            className="w-full bg-[#F5F5F7] border border-black/5 rounded-xl md:rounded-2xl p-4 text-xs md:text-sm font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[9px] font-black text-black/30 uppercase tracking-widest ml-1">Duration (MS)</label>
                            <input
                              type="number"
                              value={editingLecture.lecture.lectureDuration}
                              onChange={(e) => setEditingLecture({ ...editingLecture, lecture: { ...editingLecture.lecture, lectureDuration: Number(e.target.value) } })}
                              className="w-full bg-[#F5F5F7] border border-black/5 rounded-xl md:rounded-2xl p-4 text-xs md:text-sm font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[9px] font-black text-black/30 uppercase tracking-widest ml-1">Archive_Access</label>
                            <div
                              onClick={() => setEditingLecture({ ...editingLecture, lecture: { ...editingLecture.lecture, isPreviewFree: !editingLecture.lecture.isPreviewFree } })}
                              className={`w-full h-[52px] md:h-[54px] rounded-xl md:rounded-2xl flex items-center justify-between px-4 md:px-5 cursor-pointer transition-all ${editingLecture.lecture.isPreviewFree ? 'bg-green-500/10 border-green-500/30' : 'bg-black/5 border-black/5'}`}
                            >
                              <span className={`text-[9px] md:text-[10px] font-black uppercase tracking-widest ${editingLecture.lecture.isPreviewFree ? 'text-green-600' : 'text-black/30'}`}>
                                {editingLecture.lecture.isPreviewFree ? 'Unlocked' : 'Locked'}
                              </span>
                              {editingLecture.lecture.isPreviewFree ? <Unlock size={14} className="text-green-600" /> : <Lock size={14} className="text-black/20" />}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-black/30 uppercase tracking-widest ml-1">Stream_Link</label>
                          <input
                            type="text"
                            value={editingLecture.lecture.lectureUrl}
                            onChange={(e) => setEditingLecture({ ...editingLecture, lecture: { ...editingLecture.lecture, lectureUrl: e.target.value } })}
                            className="w-full bg-[#F5F5F7] border border-black/5 rounded-xl md:rounded-2xl p-4 text-xs md:text-sm font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all overflow-hidden"
                          />
                        </div>
                      </div>

                      <button
                        onClick={handleLectureUpdate}
                        className="w-full py-4 md:py-5 bg-[#1D1616] text-white rounded-xl md:rounded-2xl text-[10px] md:text-[11px] font-black uppercase tracking-[0.4em] hover:bg-[#D84040] shadow-xl hover:shadow-red-500/10 transition-all active:scale-95"
                      >
                        Apply_Nodal_Changes
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .quill-editor-custom .ql-toolbar.ql-snow { border: none; border-bottom: 1px solid rgba(0,0,0,0.05); padding: 1rem; }
        .quill-editor-custom .ql-container.ql-snow { border: none; font-family: inherit; font-size: 14px; color: #1D1616; padding: 1rem; }
        .quill-editor-custom .ql-editor.ql-blank::before { color: rgba(0,0,0,0.1); font-style: italic; font-weight: 500; font-family: inherit; }
      `}</style>
    </div>
  );
};

export default ManageCourse;

