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
  Terminal,
  Layers,
  Plus,
  ChevronDown,
  Archive,
  Zap,
  Globe,
  Settings,
  Lock,
  Unlock,
  PlayCircle,
  Clock,
  ArrowLeft,
  Upload,
  Sparkles,
  Users,
  Activity
} from "lucide-react";
import Quill from "quill";

import { motion, AnimatePresence } from "framer-motion";

const ManageCourse = () => {
  const { backendUrl, getToken, currency } = useContext(AppContext);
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
    toast.success("Lesson Updated");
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
      toast.error("Failed to load courses");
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
      toast.error("Failed to update visibility");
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
      const title = prompt("Enter Section Name:");
      if (!title) return;
      const newChap = {
        chapterId: crypto.randomUUID(),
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
          const title = prompt("Lesson Name:");
          const url = prompt("Video Link:");
          const duration = prompt("Duration (Minutes):");
          ch.chapterContent.push({
            lectureId: crypto.randomUUID(),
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
        toast.success("Changes saved successfully");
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
      <div className='min-h-screen flex items-center justify-center bg-[#B0E0E6]/10'>
        <div className='flex flex-col items-center gap-4'>
          <div className="w-12 h-12 border-4 border-[#4B87F8]/10 border-t-[#4B87F8] rounded-full animate-spin"></div>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/40 italic">Loading...</p>
        </div>
      </div>
    );

  return (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 max-w-7xl mx-auto space-y-8 md:space-y-12 bg-white'>

      {/* Page Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-4 py-1.5 bg-[#4B87F8]/10 border border-[#4B87F8]/20 rounded-full">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">
              {selectedCourse ? "Editor" : "Catalog"}
            </span>
          </div>
          <div className="h-px flex-1 bg-[#4B87F8]/10"></div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-4 md:gap-8">
            {selectedCourse && (
              <button
                onClick={() => { setSelectedCourse(null); quillRef.current = null; }}
                className="p-4 bg-[#B0E0E6]/20 rounded-2xl hover:bg-[#4B87F8] hover:text-white transition-all duration-500 shadow-sm border-2 border-transparent"
              >
                <ArrowLeft size={22} />
              </button>
            )}
            <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#4B87F8] industrial-title">
              {selectedCourse ? "REFINE" : "YOUR"} <span className="text-[#FFD700]">COURSES</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 px-5 py-2 bg-green-500/10 border-2 border-green-500/20 rounded-full shadow-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-green-600">Active Library</span>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {!selectedCourse ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          >
            {courses.map((course, i) => (
              <motion.div
                key={course._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group relative flex flex-col h-full bg-white border-4 border-[#B0E0E6]/20 p-5 md:p-6 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-[#4B87F8]/10 hover:border-[#4B87F8]/40 transition-all duration-500"
              >
                {/* Image Section */}
                <div className="relative aspect-video rounded-[2rem] overflow-hidden border-2 border-[#B0E0E6]/20 transition-all duration-700">
                  <img
                    src={course.courseThumbnail}
                    alt={course.courseTitle}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />

                  {/* Status Overlay */}
                  <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                    <div className="px-2.5 py-1.5 bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-[#4B87F8]/10 flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${course.isPublished ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                      <span className="text-[8px] font-black uppercase tracking-widest text-[#4B87F8]">
                        {course.isPublished ? "Public" : "Hidden"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex-1 flex flex-col pt-5">
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-[#FFD700]"></div>
                      <span className="text-[8px] font-black text-[#4B87F8]/30 uppercase tracking-[0.3em]">ID: {course._id.slice(-6).toUpperCase()}</span>
                    </div>
                    <h2 className="text-lg font-black italic uppercase tracking-tighter text-[#4B87F8] line-clamp-1 leading-tight group-hover:text-[#FFD700] transition-colors duration-500">
                      {course.courseTitle}
                    </h2>
                  </div>

                  {/* Pricing and Stats Row */}
                  <div className="mt-auto">
                    <div className="flex items-center justify-between py-4 border-y-2 border-[#4B87F8]/5 mb-5">
                      <div className="flex flex-col">
                        <span className="text-xl font-black text-[#4B87F8] tracking-tighter leading-none">
                          {currency}{course.coursePrice}
                        </span>
                        <span className="text-[7px] font-bold text-[#4B87F8]/20 uppercase tracking-[0.2em] mt-1">Access Fee</span>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#4B87F8]/5 rounded-lg border border-[#4B87F8]/10">
                          <Users size={12} className="text-[#4B87F8]" />
                          <span className="text-[10px] font-black text-[#4B87F8]">{course.enrolledStudents.length.toString().padStart(2, '0')}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => toggleVisibility(course._id)}
                        className={`flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-500 border-2 ${course.isPublished ? 'bg-white text-[#4B87F8] border-[#4B87F8]/10 hover:bg-[#4B87F8] hover:text-white' : 'bg-red-50 text-red-500 border-red-100 hover:bg-red-500 hover:text-white'}`}
                      >
                        {course.isPublished ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                      <button
                        onClick={() => setSelectedCourse(course)}
                        className="flex-1 py-3.5 bg-[#4B87F8] text-white rounded-xl text-[9px] font-black uppercase tracking-[0.3em] shadow-xl shadow-[#4B87F8]/10 hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all duration-500 border-2 border-transparent hover:border-white active:scale-95"
                      >
                        EDIT COURSE
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {courses.length === 0 && (
              <div className="col-span-full py-32 text-center space-y-6 bg-white rounded-[3rem] border-4 border-dashed border-[#B0E0E6]/40">
                <Archive size={64} className="mx-auto text-[#4B87F8]/10 animate-pulse" />
                <p className="text-[12px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/20 italic">No courses available in nursery</p>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="edit"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left: Metadata */}
              <div className="space-y-10">
                <div className="group relative">
                  <label className="flex items-center gap-2 mb-4">
                    <Terminal size={12} className="text-[#4B87F8]" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">CLASS NAME</span>
                  </label>
                  <input
                    type="text"
                    value={selectedCourse.courseTitle}
                    onChange={(e) => setSelectedCourse({ ...selectedCourse, courseTitle: e.target.value })}
                    className="w-full bg-[#B0E0E6]/10 border-4 border-[#B0E0E6]/20 rounded-[2rem] p-6 text-sm font-black italic tracking-tight outline-none focus:border-[#4B87F8] transition-all text-[#4B87F8]"
                  />
                </div>

                <div className="group relative">
                  <label className="flex items-center gap-2 mb-4">
                    <Layers size={12} className="text-[#4B87F8]" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">DESCRIPTION</span>
                  </label>
                  <div className="bg-white border-4 border-[#B0E0E6]/20 rounded-[2.5rem] p-6 shadow-sm overflow-hidden">
                    <div ref={editorRef} className="quill-editor-custom h-48 sm:h-80"></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="group relative">
                    <label className="flex items-center gap-2 mb-4">
                      <Activity size={12} className="text-[#4B87F8]" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">DIFFICULTY</span>
                    </label>
                    <select
                      value={selectedCourse.difficulty}
                      onChange={(e) => setSelectedCourse({ ...selectedCourse, difficulty: e.target.value })}
                      className="w-full bg-[#B0E0E6]/10 border-4 border-[#B0E0E6]/20 rounded-[1.5rem] p-6 text-sm font-black italic tracking-tight outline-none focus:border-[#4B87F8] appearance-none text-[#4B87F8] shadow-sm"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>

                  <div className="group relative">
                    <label className="flex items-center gap-2 mb-4">
                      <Globe size={12} className="text-[#4B87F8]" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">SYNC STATUS</span>
                    </label>
                    <div className="w-full bg-white border-4 border-[#B0E0E6]/20 rounded-[1.5rem] p-6 h-[74px] flex items-center justify-between shadow-sm">
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]">
                        {selectedCourse.isPublished ? "Live Stream" : "Private Draft"}
                      </span>
                      <div className={`w-3 h-3 rounded-full ${selectedCourse.isPublished ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Media & Structure */}
              <div className="space-y-12">
                <div className="group relative">
                  <label className="flex items-center gap-2 mb-4">
                    <Zap size={12} className="text-[#FFD700]" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">COURSE IMAGE</span>
                  </label>
                  <label className="relative cursor-pointer group/upload block">
                    <div className="w-full aspect-video bg-white border-8 border-[#B0E0E6]/20 rounded-[3rem] overflow-hidden group-hover:border-[#4B87F8] transition-all duration-700 shadow-md">
                      <img
                        src={imageFile ? URL.createObjectURL(imageFile) : selectedCourse.courseThumbnail}
                        alt="thumbnail"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                      />
                      <div className="absolute inset-0 bg-[#4B87F8]/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-4 transition-all duration-500">
                        <Upload size={48} className="text-white" />
                        <span className="text-[11px] font-black uppercase tracking-[0.3em] text-white">UPDATE ARTWORK</span>
                      </div>
                    </div>
                    <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} hidden />
                  </label>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b-4 border-[#B0E0E6]/20 pb-6">
                    <label className="flex items-center gap-3">
                      <Archive size={20} className="text-[#4B87F8]" />
                      <span className="text-xl font-black italic uppercase tracking-tighter text-[#4B87F8]">LESSON LIST</span>
                    </label>
                    <button
                      onClick={() => handleChapter("add")}
                      className="flex items-center gap-3 px-6 py-3 bg-[#4B87F8] text-white rounded-[1.2rem] shadow-lg shadow-[#4B87F8]/20 hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all duration-500 active:scale-95 border-2 border-transparent hover:border-white"
                    >
                      <Plus size={18} />
                      <span className="text-[10px] font-black uppercase tracking-widest">ADD SECTION</span>
                    </button>
                  </div>

                  <div className="space-y-6 max-h-[600px] overflow-y-auto custom-scrollbar pr-4">
                    {selectedCourse.courseContent?.map((ch, idx) => (
                      <div key={ch.chapterId} className="bg-white border-4 border-[#B0E0E6]/20 rounded-[2.5rem] p-8 space-y-8 shadow-sm hover:shadow-xl hover:shadow-[#4B87F8]/5 transition-all duration-500 group/chap">
                        <div className="flex items-center justify-between gap-6">
                          <div className="flex items-center gap-5 min-w-0">
                            <div className="w-12 h-12 rounded-[1.2rem] bg-[#4B87F8] text-white shadow-lg shadow-[#4B87F8]/20 flex items-center justify-center text-sm font-black italic border-2 border-white">
                              {(idx + 1).toString().padStart(2, '0')}
                            </div>
                            <span className="text-lg font-black italic tracking-tight text-[#4B87F8] truncate uppercase leading-none">{ch.chapterTitle}</span>
                          </div>
                          <button onClick={() => handleChapter("remove", ch.chapterId)} className="p-4 text-[#4B87F8]/10 hover:text-red-500 transition-colors shrink-0 shadow-sm rounded-2xl bg-[#B0E0E6]/5 border border-transparent hover:border-red-100">
                            <Trash2 size={24} />
                          </button>
                        </div>

                        <div className="space-y-4 pl-12 border-l-4 border-[#B0E0E6]/10">
                          {ch.chapterContent?.map((lec, i) => (
                            <div key={lec.lectureId} className="flex items-center justify-between gap-6 group/lec bg-white p-5 rounded-[1.5rem] border-2 border-[#B0E0E6]/20 hover:border-[#4B87F8] transition-all duration-500 shadow-sm hover:shadow-md">
                              <div className="flex flex-col min-w-0">
                                <span className="text-sm font-black text-[#4B87F8] truncate uppercase italic leading-none">{lec.lectureTitle}</span>
                                <span className="text-[9px] font-black uppercase tracking-widest text-[#4B87F8]/30 truncate mt-2">{lec.lectureDuration} MINS • {lec.isPreviewFree ? "Open Access" : "LOCKED"}</span>
                              </div>
                              <div className="flex gap-3 shrink-0">
                                <button onClick={() => setEditingLecture({ chapterId: ch.chapterId, lecture: lec })} className="p-3 text-[#4B87F8]/20 hover:text-[#4B87F8] transition-all duration-500 rounded-xl hover:bg-[#B0E0E6]/20">
                                  <Edit3 size={18} />
                                </button>
                                <button onClick={() => handleLecture(ch.chapterId, "remove", i)} className="p-3 text-[#4B87F8]/20 hover:text-red-500 transition-all duration-500 rounded-xl hover:bg-red-50">
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            </div>
                          ))}
                          <button
                            onClick={() => handleLecture(ch.chapterId, "add")}
                            className="w-full py-5 border-4 border-dashed border-[#B0E0E6]/20 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/30 hover:border-[#4B87F8] hover:text-[#4B87F8] transition-all duration-500 mt-4 shadow-sm"
                          >
                            + INSERT NEW LESSON
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Hub Actions */}
            <div className="pt-16 flex flex-col md:flex-row items-center gap-10 border-t-4 border-[#B0E0E6]/20">
              <div className="flex-1 space-y-3 text-center md:text-left">
                <span className="text-[11px] font-black text-[#4B87F8] uppercase tracking-[0.4em]">FINISH EDITING</span>
                <p className="text-[10px] font-bold text-[#4B87F8]/30 uppercase tracking-widest leading-relaxed max-w-md">Saving changes will update the class for all your students instantly.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-8 w-full md:w-auto">
                <button
                  onClick={() => { setSelectedCourse(null); quillRef.current = null; }}
                  className="px-14 py-6 bg-white border-4 border-[#B0E0E6]/20 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/40 hover:bg-[#B0E0E6]/10 transition-all duration-500 shadow-sm"
                >
                  Discard Changes
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="relative group px-20 py-6 bg-[#4B87F8] text-white rounded-[2rem] shadow-xl shadow-[#4B87F8]/10 hover:shadow-2xl hover:shadow-[#FFD700]/20 hover:-translate-y-2 transition-all duration-500 border-4 border-white"
                >
                  <div className="relative z-10 flex items-center justify-center gap-5">
                    {saving ? <Loader2 className="animate-spin text-white" size={24} /> : <ShieldCheck size={24} className="text-white group-hover:scale-125 transition-all duration-500" />}
                    <span className="text-base font-black italic uppercase tracking-widest whitespace-nowrap">
                      {saving ? "SAVING..." : "SAVE CHANGES"}
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Edit Lesson Modal */}
            <AnimatePresence>
              {editingLecture && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setEditingLecture(null)}
                    className="absolute inset-0 bg-[#4B87F8]/20 backdrop-blur-xl"
                  ></motion.div>

                  <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 50 }}
                    className="relative w-full max-w-xl bg-white border-8 border-[#B0E0E6]/40 rounded-[3.5rem] shadow-2xl overflow-hidden p-10 md:p-16"
                  >
                    <button onClick={() => setEditingLecture(null)} className="absolute top-10 right-10 p-4 text-[#4B87F8]/20 hover:text-[#4B87F8] transition-colors">
                      <X size={28} />
                    </button>

                    <div className="space-y-12">
                      <header className="space-y-3">
                        <div className="flex items-center gap-4">
                          <Sparkles size={16} className="text-[#FFD700]" />
                          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#4B87F8]/30">LESSON MOD</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-[#4B87F8]">EDIT CONTENT</h2>
                      </header>

                      <div className="space-y-8">
                        <div className="space-y-4">
                          <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest ml-1">CONTENT TITLE</label>
                          <input
                            type="text"
                            value={editingLecture.lecture.lectureTitle}
                            onChange={(e) => setEditingLecture({ ...editingLecture, lecture: { ...editingLecture.lecture, lectureTitle: e.target.value } })}
                            className="w-full bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/10 rounded-2xl p-6 text-sm font-black italic tracking-tight outline-none focus:border-[#4B87F8] transition-all text-[#4B87F8]"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-8">
                          <div className="space-y-4">
                            <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest ml-1">TIME (MINS)</label>
                            <input
                              type="number"
                              value={editingLecture.lecture.lectureDuration}
                              onChange={(e) => setEditingLecture({ ...editingLecture, lecture: { ...editingLecture.lecture, lectureDuration: Number(e.target.value) } })}
                              className="w-full bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/10 rounded-2xl p-6 text-sm font-black italic tracking-tight outline-none focus:border-[#4B87F8] transition-all text-[#4B87F8]"
                            />
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest ml-1">ACCESS</label>
                            <div
                              onClick={() => setEditingLecture({ ...editingLecture, lecture: { ...editingLecture.lecture, isPreviewFree: !editingLecture.lecture.isPreviewFree } })}
                              className={`w-full h-[74px] rounded-2xl flex items-center justify-between px-8 cursor-pointer border-2 transition-all duration-500 ${editingLecture.lecture.isPreviewFree ? 'bg-green-500/10 border-green-500/30' : 'bg-[#B0E0E6]/10 border-[#4B87F8]/10'}`}
                            >
                              <span className={`text-[10px] font-black uppercase tracking-widest ${editingLecture.lecture.isPreviewFree ? 'text-green-600' : 'text-[#4B87F8]/30'}`}>
                                {editingLecture.lecture.isPreviewFree ? 'Public' : 'Hidden'}
                              </span>
                              {editingLecture.lecture.isPreviewFree ? <Unlock size={20} className="text-green-600" /> : <Lock size={20} className="text-[#4B87F8]/20" />}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest ml-1">VIDEO URL</label>
                          <input
                            type="text"
                            value={editingLecture.lecture.lectureUrl}
                            onChange={(e) => setEditingLecture({ ...editingLecture, lecture: { ...editingLecture.lecture, lectureUrl: e.target.value } })}
                            className="w-full bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/10 rounded-2xl p-6 text-sm font-black italic tracking-tight outline-none focus:border-[#4B87F8] transition-all text-[#4B87F8]"
                          />
                        </div>
                      </div>

                      <button
                        onClick={handleLectureUpdate}
                        className="w-full py-7 bg-[#4B87F8] text-white rounded-2xl text-[12px] font-black uppercase tracking-[0.4em] shadow-xl shadow-[#4B87F8]/20 hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all duration-500 active:scale-95 border-2 border-transparent hover:border-white"
                      >
                        UPDATE LESSON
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
        .quill-editor-custom .ql-toolbar.ql-snow { border: none; border-bottom: 4px solid rgba(75, 135, 248, 0.05); padding: 2rem; background: rgba(176, 224, 230, 0.1); border-radius: 2.5rem 2.5rem 0 0; }
        .quill-editor-custom .ql-container.ql-snow { border: none; font-family: inherit; font-size: 16px; color: #4B87F8; padding: 2rem; }
        .quill-editor-custom .ql-editor.ql-blank::before { color: rgba(75, 135, 248, 0.1); font-style: italic; font-weight: 500; font-family: inherit; }
        .quill-editor-custom .ql-editor { min-height: 250px; }
      `}</style>
    </div>
  );
};

export default ManageCourse;
