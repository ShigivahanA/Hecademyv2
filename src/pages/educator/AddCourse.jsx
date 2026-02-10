import React, { useContext, useEffect, useRef, useState } from 'react';
import { toast } from "../../context/ToastContext"
import Quill from 'quill';
import axios from 'axios'
import { AppContext } from '../../context/AppContext';
import {
  Plus,
  Trash2,
  ChevronDown,
  Upload,
  ShieldCheck,
  Terminal,
  FileText,
  DollarSign,
  Layers,
  Sparkles,
  Link as LinkIcon,
  PlayCircle,
  Clock,
  Unlock,
  Lock,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AddCourse = () => {
  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const { backendUrl, getToken } = useContext(AppContext)

  const [courseTitle, setCourseTitle] = useState('')
  const [coursePrice, setCoursePrice] = useState(0)
  const [discount, setDiscount] = useState(0)
  const [image, setImage] = useState(null)
  const [chapters, setChapters] = useState([]);
  const [tags, setTags] = useState([])
  const [difficulty, setDifficulty] = useState("beginner")
  const [showPopup, setShowPopup] = useState(false);
  const [currentChapterId, setCurrentChapterId] = useState(null);
  const [lectureDetails, setLectureDetails] = useState({
    lectureTitle: '',
    lectureDuration: '',
    lectureUrl: '',
    isPreviewFree: false,
  });

  const handleChapter = (action, chapterId) => {
    if (action === 'add') {
      const title = prompt('Enter Section Name:');
      if (title) {
        const newChapter = {
          chapterId: crypto.randomUUID(),
          chapterTitle: title,
          chapterContent: [],
          collapsed: false,
          chapterOrder: chapters.length > 0 ? chapters.slice(-1)[0].chapterOrder + 1 : 1,
        };
        setChapters([...chapters, newChapter]);
      }
    } else if (action === 'remove') {
      setChapters(chapters.filter((chapter) => chapter.chapterId !== chapterId));
    } else if (action === 'toggle') {
      setChapters(
        chapters.map((chapter) =>
          chapter.chapterId === chapterId ? { ...chapter, collapsed: !chapter.collapsed } : chapter
        )
      );
    }
  };

  const handleLecture = (action, chapterId, lectureIndex) => {
    if (action === 'add') {
      setCurrentChapterId(chapterId);
      setShowPopup(true);
    } else if (action === 'remove') {
      setChapters(
        chapters.map((chapter) => {
          if (chapter.chapterId === chapterId) {
            chapter.chapterContent.splice(lectureIndex, 1);
          }
          return chapter;
        })
      );
    }
  };

  const addLecture = () => {
    setChapters(
      chapters.map((chapter) => {
        if (chapter.chapterId === currentChapterId) {
          const newLecture = {
            ...lectureDetails,
            lectureOrder: chapter.chapterContent.length > 0 ? chapter.chapterContent.slice(-1)[0].lectureOrder + 1 : 1,
            lectureId: crypto.randomUUID()
          };
          chapter.chapterContent.push(newLecture);
        }
        return chapter;
      })
    );
    setShowPopup(false);
    setLectureDetails({
      lectureTitle: '',
      lectureDuration: '',
      lectureUrl: '',
      isPreviewFree: false,
    });
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();

      if (!image) {
        return toast.error('Course image is missing')
      }

      const courseData = {
        courseTitle,
        courseDescription: quillRef.current.root.innerHTML,
        coursePrice: Number(coursePrice),
        discount: Number(discount),
        courseContent: chapters,
        tags,
        difficulty
      }

      const formData = new FormData()
      formData.append('courseData', JSON.stringify(courseData))
      formData.append('image', image)

      const token = await getToken()
      const { data } = await axios.post(
        backendUrl + '/api/educator/add-course',
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (data.success) {
        toast.success("Course created successfully")
        setCourseTitle('')
        setCoursePrice(0)
        setDiscount(0)
        setImage(null)
        setTags([])
        setDifficulty("beginner")
        setChapters([])
        quillRef.current.root.innerHTML = ""
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  };

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: 'snow',
      });
    }
  }, []);

  return (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 max-w-5xl mx-auto space-y-8 md:space-y-12 bg-white'>

      {/* Page Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-4 py-1.5 bg-[#4B87F8]/10 border border-[#4B87F8]/20 rounded-full">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Class Builder</span>
          </div>
          <div className="h-px flex-1 bg-[#4B87F8]/10"></div>
        </div>
        <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#4B87F8]">
          NEW <span className="text-[#FFD700]">COURSE</span>
        </h1>
      </header>

      <form onSubmit={handleSubmit} className='space-y-8 md:space-y-12'>

        {/* Basic Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <div className="space-y-10">
            <div className="group relative">
              <label className="flex items-center gap-2 mb-4">
                <Terminal size={12} className="text-[#4B87F8]" />
                <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">CLASS NAME</span>
              </label>
              <input
                onChange={e => setCourseTitle(e.target.value)}
                value={courseTitle}
                type="text"
                placeholder='e.g. Modern Web Development'
                className='w-full bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/10 rounded-[1.5rem] p-6 text-sm font-black italic tracking-tight outline-none focus:border-[#4B87F8] transition-all selection:bg-[#4B87F8]/10 text-[#4B87F8]'
                required
              />
            </div>

            <div className="group relative">
              <label className="flex items-center gap-2 mb-4">
                <Sparkles size={12} className="text-[#4B87F8]" />
                <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">TAGS</span>
              </label>
              <input
                type="text"
                value={tags.join(",")}
                onChange={e => setTags(e.target.value.split(",").map(t => t.trim()))}
                placeholder="Design, Tech, Code"
                className='w-full bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/10 rounded-[1.5rem] p-6 text-sm font-black italic tracking-tight outline-none focus:border-[#4B87F8] transition-all text-[#4B87F8]'
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="group relative">
                <label className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">DIFFICULTY</span>
                </label>
                <select
                  value={difficulty}
                  onChange={e => setDifficulty(e.target.value)}
                  className='w-full bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/10 rounded-[1.5rem] p-6 text-sm font-black italic tracking-tight outline-none focus:border-[#4B87F8] appearance-none text-[#4B87F8]'
                  required
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              <div className="group relative">
                <label className="flex items-center gap-3 mb-4">
                  <DollarSign size={12} className="text-[#4B87F8]" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">BASE PRICE</span>
                </label>
                <input
                  onChange={e => setCoursePrice(e.target.value)}
                  value={coursePrice}
                  type="number"
                  placeholder='0'
                  className='w-full bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/10 rounded-[1.5rem] p-6 text-sm font-black italic tracking-tight outline-none focus:border-[#4B87F8] transition-all text-[#4B87F8]'
                  required
                />
              </div>
            </div>
          </div>

          {/* Media Upload */}
          <div className="space-y-8">
            <div className="group relative h-full">
              <label className="flex items-center gap-2 mb-4">
                <Layers size={12} className="text-[#4B87F8]" />
                <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">COURSE IMAGE</span>
              </label>
              <label htmlFor='thumbnailImage' className="relative cursor-pointer block h-full">
                <div className="w-full h-full min-h-[250px] bg-white border-4 border-dashed border-[#B0E0E6]/40 rounded-[2.5rem] flex flex-col items-center justify-center gap-8 hover:border-[#4B87F8] transition-all overflow-hidden relative shadow-sm group">
                  {image ? (
                    <div className="absolute inset-0">
                      <img src={URL.createObjectURL(image)} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Cover" />
                      <div className="absolute inset-0 bg-[#4B87F8]/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                        <Upload size={40} className="text-white" />
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="p-6 bg-[#B0E0E6]/20 rounded-[2rem] text-[#4B87F8] group-hover:bg-[#4B87F8] group-hover:text-white transition-all duration-500 shadow-md">
                        <Upload size={32} />
                      </div>
                      <div className="text-center px-6">
                        <p className="text-[11px] font-black uppercase tracking-widest text-[#4B87F8]">DRAG OR CLICK TO UPLOAD</p>
                        <p className="text-[9px] font-bold text-[#4B87F8]/30 uppercase tracking-[0.2em] mt-3 italic">WebP or PNG Preferred</p>
                      </div>
                    </>
                  )}
                </div>
                <input type="file" id='thumbnailImage' onChange={e => setImage(e.target.files[0])} accept="image/*" hidden />
              </label>
            </div>
          </div>
        </div>

        {/* Content Editor */}
        <div className="space-y-6">
          <label className="flex items-center gap-2 mb-4">
            <FileText size={12} className="text-[#4B87F8]" />
            <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">DESCRIPTION</span>
          </label>
          <div className="bg-white border-4 border-[#B0E0E6]/20 rounded-[2.5rem] p-6 overflow-hidden shadow-sm">
            <div ref={editorRef} className="quill-editor-custom h-48 md:h-80"></div>
          </div>
        </div>

        {/* Course Structure */}
        <div className="space-y-10">
          <div className="flex items-center justify-between border-b-2 border-[#4B87F8]/5 pb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#4B87F8] flex items-center justify-center text-white shadow-lg shadow-[#4B87F8]/20 border-2 border-white">
                <Layers size={22} />
              </div>
              <h3 className="text-2xl font-black uppercase italic tracking-tighter text-[#4B87F8]">MODULES</h3>
            </div>
            <div className="flex items-center gap-3 px-5 py-2 bg-[#B0E0E6]/10 rounded-full border border-[#4B87F8]/10">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] font-black text-[#4B87F8]/60 uppercase tracking-widest">{chapters.length} Units Ready</span>
            </div>
          </div>

          <div className="space-y-8">
            {chapters.map((chapter, chapterIndex) => (
              <motion.div
                key={chapter.chapterId}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border-4 border-[#B0E0E6]/20 rounded-[2.5rem] overflow-hidden group/chapter shadow-sm hover:shadow-xl hover:shadow-[#4B87F8]/5 transition-all duration-500"
              >
                <div className="flex flex-col md:flex-row justify-between md:items-center p-8 md:p-12 gap-8">
                  <div className="flex items-center gap-8 min-w-0">
                    <button
                      type="button"
                      onClick={() => handleChapter('toggle', chapter.chapterId)}
                      className={`p-4 rounded-2xl transition-all duration-500 shadow-md ${!chapter.collapsed ? "rotate-180 bg-[#4B87F8] text-white shadow-[#4B87F8]/20" : "bg-[#B0E0E6]/20 text-[#4B87F8] hover:bg-[#4B87F8] hover:text-white"}`}
                    >
                      <ChevronDown size={24} />
                    </button>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[9px] font-black text-[#FFD700] uppercase tracking-[0.4em] mb-2 leading-none">SECTION {(chapterIndex + 1).toString().padStart(2, '0')}</span>
                      <span className="text-xl md:text-2xl font-black italic text-[#4B87F8] tracking-tight truncate uppercase leading-none">{chapter.chapterTitle}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-10 border-t-2 md:border-t-0 border-[#B0E0E6]/10 pt-6 md:pt-0">
                    <div className="flex flex-col items-end">
                      <span className="text-[14px] font-black text-[#4B87F8] leading-none">{chapter.chapterContent.length}</span>
                      <span className="text-[8px] font-black text-[#4B87F8]/20 uppercase tracking-[0.2em] mt-1">LESSONS</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleChapter('remove', chapter.chapterId)}
                      className="p-4 text-[#4B87F8]/20 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all shadow-sm border border-transparent hover:border-red-100"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {!chapter.collapsed && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t-4 border-[#B0E0E6]/10 p-4 md:p-10 space-y-6 bg-[#B0E0E6]/5"
                    >
                      {chapter.chapterContent.map((lecture, lectureIndex) => (
                        <div key={lecture.lectureId} className="flex items-center justify-between p-6 bg-white border-2 border-[#4B87F8]/5 rounded-[1.5rem] group/lecture hover:border-[#4B87F8] transition-all duration-500 gap-8 shadow-sm hover:shadow-lg">
                          <div className="flex items-center gap-6 min-w-0">
                            <div className="w-14 h-14 rounded-2xl bg-[#B0E0E6]/20 flex items-center justify-center text-[#4B87F8] group-hover/lecture:bg-[#4B87F8] group-hover/lecture:text-white transition-all duration-500 shrink-0 shadow-sm border-2 border-white">
                              <PlayCircle size={28} />
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="text-base font-black text-[#4B87F8] truncate uppercase italic leading-none">{lecture.lectureTitle}</span>
                              <div className="flex items-center gap-6 mt-3">
                                <div className="flex items-center gap-2 text-[#4B87F8]/40">
                                  <Clock size={14} />
                                  <span className="text-[10px] font-bold">{lecture.lectureDuration} MINS</span>
                                </div>
                                <div className={`flex items-center gap-2 ${lecture.isPreviewFree ? 'text-green-500' : 'text-[#4B87F8]/40'}`}>
                                  {lecture.isPreviewFree ? <Unlock size={14} /> : <Lock size={14} />}
                                  <span className="text-[10px] font-black uppercase tracking-widest">{lecture.isPreviewFree ? 'OPEN PREVIEW' : 'LOCKED'}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleLecture('remove', chapter.chapterId, lectureIndex)}
                            className="p-3 text-[#4B87F8]/20 hover:text-red-500 transition-colors shrink-0"
                          >
                            <Trash2 size={22} />
                          </button>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => handleLecture('add', chapter.chapterId)}
                        className="w-full py-6 border-4 border-dashed border-[#B0E0E6]/40 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/30 hover:border-[#4B87F8] hover:text-[#4B87F8] transition-all bg-white hover:bg-[#4B87F8]/5 shadow-sm"
                      >
                        + ADD NEW LESSON
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}

            <button
              type="button"
              onClick={() => handleChapter('add')}
              className="w-full py-10 border-4 border-dashed border-[#B0E0E6]/40 rounded-[3rem] flex items-center justify-center gap-6 text-[#4B87F8] hover:border-[#4B87F8] hover:bg-[#4B87F8]/5 transition-all group/addNode shadow-sm"
            >
              <div className="p-4 bg-[#FFD700] text-[#4B87F8] rounded-2xl group-hover/addNode:scale-110 shadow-lg shadow-[#FFD700]/20 transition-all duration-500 border-2 border-white">
                <Plus size={32} />
              </div>
              <span className="text-sm font-black uppercase tracking-[0.4em]">INSERT NEW SECTION</span>
            </button>
          </div>
        </div>

        {/* Action Bar */}
        <div className="pt-16 flex flex-col md:flex-row items-center gap-10 border-t-4 border-[#B0E0E6]/20">
          <div className="flex-1 space-y-3 text-center md:text-left">
            <span className="text-[11px] font-black text-[#4B87F8] uppercase tracking-[0.4em]">ALMOST DONE</span>
            <p className="text-[10px] font-bold text-[#4B87F8]/30 uppercase tracking-[0.2em] leading-relaxed max-w-md">Verify all modules and lessons before making the course live for students.</p>
          </div>

          <button
            type="submit"
            className='group relative w-full md:w-auto px-16 py-7 overflow-hidden rounded-[2rem] bg-[#4B87F8] border-4 border-white shadow-xl shadow-[#4B87F8]/10 hover:shadow-2xl hover:shadow-[#FFD700]/20 hover:-translate-y-2 transition-all duration-500'
          >
            <div className="relative z-10 flex items-center justify-center gap-5">
              <ShieldCheck size={24} className="text-white group-hover:scale-125 transition-all duration-500" />
              <span className="text-base font-black italic uppercase tracking-widest text-white">CREATE COURSE</span>
            </div>
            {/* Hover Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </button>
        </div>
      </form>

      {/* Lecture Modal */}
      <AnimatePresence>
        {showPopup && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPopup(false)}
              className="absolute inset-0 bg-[#4B87F8]/20 backdrop-blur-xl"
            ></motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative w-full max-w-xl bg-white border-8 border-[#B0E0E6]/40 rounded-[3.5rem] shadow-2xl overflow-hidden p-10 md:p-16"
            >
              <button
                onClick={() => setShowPopup(false)}
                className="absolute top-10 right-10 p-4 text-[#4B87F8]/20 hover:text-[#4B87F8] transition-colors"
              >
                <X size={28} />
              </button>

              <div className="space-y-12">
                <header className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Plus size={16} className="text-[#FFD700]" />
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#4B87F8]/30">NEW LESSON</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-[#4B87F8]">ADD CONTENT</h2>
                </header>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest ml-1">LESSON NAME</label>
                    <input
                      type="text"
                      placeholder="e.g. Introduction to Design"
                      className="w-full bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/10 rounded-2xl p-6 text-sm font-black italic tracking-tight outline-none focus:border-[#4B87F8] transition-all text-[#4B87F8]"
                      value={lectureDetails.lectureTitle}
                      onChange={(e) => setLectureDetails({ ...lectureDetails, lectureTitle: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest ml-1">TIME (MINS)</label>
                      <input
                        type="number"
                        placeholder="60"
                        className="w-full bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/10 rounded-2xl p-6 text-sm font-black italic tracking-tight outline-none focus:border-[#4B87F8] transition-all text-[#4B87F8]"
                        value={lectureDetails.lectureDuration}
                        onChange={(e) => setLectureDetails({ ...lectureDetails, lectureDuration: e.target.value })}
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest ml-1">PREVIEW</label>
                      <div
                        onClick={() => setLectureDetails({ ...lectureDetails, isPreviewFree: !lectureDetails.isPreviewFree })}
                        className={`w-full h-[70px] rounded-2xl flex items-center justify-between px-8 cursor-pointer border-2 transition-all duration-500 ${lectureDetails.isPreviewFree ? 'bg-green-500/10 border-green-500/30' : 'bg-[#B0E0E6]/10 border-[#4B87F8]/10'}`}
                      >
                        <span className={`text-[10px] font-black uppercase tracking-widest ${lectureDetails.isPreviewFree ? 'text-green-600' : 'text-[#4B87F8]/30'}`}>
                          {lectureDetails.isPreviewFree ? 'PUBLIC' : 'LOCKED'}
                        </span>
                        {lectureDetails.isPreviewFree ? <Unlock size={20} className="text-green-600" /> : <Lock size={20} className="text-[#4B87F8]/20" />}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest ml-1">VIDEO URL</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Paste your video link..."
                        className="w-full bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/10 rounded-2xl p-6 pl-16 text-sm font-black italic tracking-tight outline-none focus:border-[#4B87F8] transition-all text-[#4B87F8]"
                        value={lectureDetails.lectureUrl}
                        onChange={(e) => setLectureDetails({ ...lectureDetails, lectureUrl: e.target.value })}
                      />
                      <LinkIcon size={22} className="absolute left-7 top-1/2 -translate-y-1/2 text-[#4B87F8]/30" />
                    </div>
                  </div>
                </div>

                <button
                  type='button'
                  className="w-full py-7 bg-[#4B87F8] text-white rounded-2xl text-[12px] font-black uppercase tracking-[0.4em] shadow-xl shadow-[#4B87F8]/20 hover:bg-[#FFD700] hover:text-[#4B87F8] hover:translate-y-[-4px] transition-all duration-500 border-2 border-transparent hover:border-white active:scale-95"
                  onClick={addLecture}
                >
                  ADD LESSON
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .quill-editor-custom .ql-toolbar.ql-snow { border: none; border-bottom: 4px solid rgba(75, 135, 248, 0.05); padding: 2rem; background: rgba(176, 224, 230, 0.1); border-radius: 2rem 2rem 0 0; }
        .quill-editor-custom .ql-container.ql-snow { border: none; font-family: inherit; font-size: 16px; color: #4B87F8; padding: 2rem; }
        .quill-editor-custom .ql-editor.ql-blank::before { color: rgba(75, 135, 248, 0.2); font-style: italic; font-weight: 500; font-family: inherit; }
        .quill-editor-custom .ql-editor { min-height: 200px; }
      `}</style>
    </div>
  );
};

export default AddCourse;
