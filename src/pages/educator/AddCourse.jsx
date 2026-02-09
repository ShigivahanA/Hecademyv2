import React, { useContext, useEffect, useRef, useState } from 'react';
import { assets } from '../../assets/assets';
import { toast } from "../../context/ToastContext"
import Quill from 'quill';
import uniqid from 'uniqid';
import axios from 'axios'
import { AppContext } from '../../context/AppContext';
import {
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Upload,
  ShieldCheck,
  Zap,
  Activity,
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
      const title = prompt('Enter Tactical Chapter Name:');
      if (title) {
        const newChapter = {
          chapterId: uniqid(),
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
            lectureId: uniqid()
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
        return toast.error('Thumbnail Archive Missing')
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
        toast.success(data.message)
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
    <div className='min-h-screen p-4 md:p-12 lg:p-16 max-w-5xl mx-auto space-y-8 md:space-y-12'>

      {/* 🚀 Mission Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#D84040]/10 border border-[#D84040]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#D84040]">Module_Assembly</span>
          </div>
          <div className="h-px flex-1 bg-black/5"></div>
        </div>
        <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#1D1616] industrial-title">
          Initialize_Tactical_Archive
        </h1>
      </header>

      <form onSubmit={handleSubmit} className='space-y-8 md:space-y-10'>

        {/* 📟 Primary Configuration Node */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Left Col: Core Metadata */}
          <div className="space-y-6">
            <div className="group relative">
              <label className="flex items-center gap-2 mb-2">
                <Terminal size={12} className="text-[#D84040]" />
                <span className="text-[10px] font-black uppercase tracking-widest text-black/40">ARCHIVE_IDENTITY</span>
              </label>
              <input
                onChange={e => setCourseTitle(e.target.value)}
                value={courseTitle}
                type="text"
                placeholder='e.g. Adv_Tactical_React_v1'
                className='w-full bg-white border border-black/5 rounded-xl md:rounded-2xl p-4 md:p-5 text-sm font-black italic tracking-tight outline-none focus:border-[#D84040]/30 selection:bg-[#D84040]/10 transition-all'
                required
              />
            </div>

            <div className="group relative">
              <label className="flex items-center gap-2 mb-2">
                <Sparkles size={12} className="text-[#D84040]" />
                <span className="text-[10px] font-black uppercase tracking-widest text-black/40">INTELLIGENCE_TAGS</span>
              </label>
              <input
                type="text"
                value={tags.join(",")}
                onChange={e => setTags(e.target.value.split(",").map(t => t.trim()))}
                placeholder="React, GSAP, God_Mode"
                className='w-full bg-white border border-black/5 rounded-xl md:rounded-2xl p-4 md:p-5 text-sm font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all'
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <div className="group relative">
                <label className="flex items-center gap-2 mb-2">
                  <Activity size={12} className="text-[#D84040]" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-black/40">THREAT_LEVEL</span>
                </label>
                <select
                  value={difficulty}
                  onChange={e => setDifficulty(e.target.value)}
                  className='w-full bg-white border border-black/5 rounded-xl md:rounded-2xl p-4 md:p-5 text-sm font-black italic tracking-tight outline-none focus:border-[#D84040]/30 appearance-none'
                  required
                >
                  <option value="beginner">ROOKIE_BN</option>
                  <option value="intermediate">OPERATIVE_IT</option>
                  <option value="advanced">ELITE_AD</option>
                </select>
              </div>

              <div className="group relative">
                <label className="flex items-center gap-2 mb-2">
                  <DollarSign size={12} className="text-[#D84040]" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-black/40">ACCESS_FEE</span>
                </label>
                <input
                  onChange={e => setCoursePrice(e.target.value)}
                  value={coursePrice}
                  type="number"
                  placeholder='0'
                  className='w-full bg-white border border-black/5 rounded-xl md:rounded-2xl p-4 md:p-5 text-sm font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all'
                  required
                />
              </div>
            </div>
          </div>

          {/* Right Col: Media & Yield */}
          <div className="space-y-6">
            <div className="group relative h-full">
              <label className="flex items-center gap-2 mb-2">
                <Layers size={12} className="text-[#D84040]" />
                <span className="text-[10px] font-black uppercase tracking-widest text-black/40">VISUAL_THUMBNAIL</span>
              </label>
              <label htmlFor='thumbnailImage' className="relative cursor-pointer group/upload block h-[180px] sm:h-auto lg:h-[calc(100%-2.5rem)]">
                <div className="w-full h-full min-h-[160px] bg-white border-2 border-dashed border-black/5 rounded-[1.5rem] md:rounded-[2.5rem] flex flex-col items-center justify-center gap-4 group-hover/upload:border-[#D84040]/20 transition-all overflow-hidden relative shadow-sm">
                  {image ? (
                    <div className="absolute inset-0 group">
                      <img src={URL.createObjectURL(image)} className="w-full h-full object-cover grayscale group-hover/upload:grayscale-0 transition-all duration-700" alt="Thumbnail" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/upload:opacity-100 flex items-center justify-center transition-all">
                        <Upload size={24} className="text-white" />
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="p-4 bg-black/5 rounded-2xl text-[#D84040] group-hover/upload:bg-[#1D1616] group-hover/upload:text-white transition-all duration-500">
                        <Upload size={24} />
                      </div>
                      <div className="text-center px-4">
                        <p className="text-[10px] md:text-[11px] font-black uppercase tracking-widest text-[#1D1616]">Upload_Sector_Data</p>
                        <p className="text-[8px] md:text-[9px] font-bold text-black/20 uppercase tracking-[0.2em] mt-1">SDR_Link_Detected</p>
                      </div>
                    </>
                  )}
                </div>
                <input type="file" id='thumbnailImage' onChange={e => setImage(e.target.files[0])} accept="image/*" hidden />
              </label>
            </div>
          </div>
        </div>

        {/* 📝 Tactical Dossier: Description */}
        <div className="space-y-4">
          <label className="flex items-center gap-2 mb-2">
            <FileText size={12} className="text-[#D84040]" />
            <span className="text-[10px] font-black uppercase tracking-widest text-black/40">MISSION_OBJECTIVES</span>
          </label>
          <div className="bg-white border border-black/5 rounded-[1.5rem] md:rounded-[2.5rem] p-3 md:p-4 overflow-hidden shadow-sm">
            <div ref={editorRef} className="quill-editor-custom h-48 md:h-64"></div>
          </div>
        </div>

        {/* 📚 Archival Nodes: Chapters & Lectures */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <label className="flex items-center gap-2">
              <Layers size={12} className="text-[#D84040]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-black/40">ARCHIVAL_STRUCTURE</span>
            </label>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#D84040] animate-pulse"></div>
              <span className="text-[9px] font-black text-black/20 uppercase tracking-widest">{chapters.length} NODES_INITIALIZED</span>
            </div>
          </div>

          <div className="space-y-4">
            {chapters.map((chapter, chapterIndex) => (
              <motion.div
                key={chapter.chapterId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/40 backdrop-blur-xl border border-black/5 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden group/chapter"
              >
                <div className="flex flex-col md:flex-row justify-between md:items-center p-5 md:p-8 gap-4">
                  <div className="flex items-center gap-4 md:gap-6">
                    <button
                      type="button"
                      onClick={() => handleChapter('toggle', chapter.chapterId)}
                      className={`p-2 bg-black/5 rounded-xl text-[#1D1616] transition-all duration-500 shrink-0 ${!chapter.collapsed && "rotate-180 bg-[#1D1616] text-white"}`}
                    >
                      <ChevronDown size={18} />
                    </button>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[8px] md:text-[9px] font-black text-[#D84040] uppercase tracking-[0.3em]">NODE_{(chapterIndex + 1).toString().padStart(2, '0')}</span>
                      <span className="text-md md:text-lg font-black italic text-[#1D1616] tracking-tight truncate">{chapter.chapterTitle}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto">
                    <span className="text-[8px] font-black text-black/20 uppercase tracking-widest">{chapter.chapterContent.length}_STREAMS</span>
                    <button
                      type="button"
                      onClick={() => handleChapter('remove', chapter.chapterId)}
                      className="p-3 text-black/20 hover:text-[#D84040] hover:bg-red-50 rounded-xl md:rounded-2xl transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {!chapter.collapsed && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-black/5 p-4 md:p-8 space-y-4"
                    >
                      {chapter.chapterContent.map((lecture, lectureIndex) => (
                        <div key={lecture.lectureId} className="flex items-center justify-between p-4 md:p-5 bg-white border border-black/5 rounded-xl md:rounded-2xl group/lecture hover:border-[#D84040]/20 transition-all gap-4">
                          <div className="flex items-center gap-4 md:gap-5 min-w-0">
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-black/5 flex items-center justify-center text-[#D84040]/40 group-hover/lecture:text-[#D84040] transition-colors shrink-0">
                              <PlayCircle size={18} />
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="text-xs md:text-sm font-black text-[#1D1616] truncate">{lecture.lectureTitle}</span>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                                <div className="flex items-center gap-1">
                                  <Clock size={10} className="text-black/20" />
                                  <span className="text-[8px] md:text-[9px] font-bold text-black/20">{lecture.lectureDuration}M</span>
                                </div>
                                <div className={`flex items-center gap-1 ${lecture.isPreviewFree ? 'text-green-500' : 'text-black/20'}`}>
                                  {lecture.isPreviewFree ? <Unlock size={10} /> : <Lock size={10} />}
                                  <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest">{lecture.isPreviewFree ? 'UNLOCKED' : 'LOCKED'}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleLecture('remove', chapter.chapterId, lectureIndex)}
                            className="p-2 text-black/10 hover:text-[#D84040] transition-colors shrink-0"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => handleLecture('add', chapter.chapterId)}
                        className="w-full py-4 border-2 border-dashed border-black/5 rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-black/20 hover:border-[#D84040]/20 hover:text-[#D84040] transition-all bg-white/40"
                      >
                        + Initialize_Stream_Input
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}

            <button
              type="button"
              onClick={() => handleChapter('add')}
              className="w-full py-5 md:py-6 border-2 border-dashed border-black/10 rounded-[1.5rem] md:rounded-[2.5rem] flex items-center justify-center gap-3 text-[#1D1616] hover:border-[#D84040]/40 hover:bg-[#D84040]/5 transition-all group/addNode"
            >
              <div className="p-2 bg-[#1D1616] text-white rounded-lg md:rounded-xl group-hover/addNode:scale-110 transition-transform">
                <Plus size={18} />
              </div>
              <span className="text-[9px] md:text-[11px] font-black uppercase tracking-widest md:tracking-[0.3em] text-center">Initialize_New_Node_Structure</span>
            </button>
          </div>
        </div>

        {/* 🚁 Deploy Logic */}
        <div className="pt-8 md:pt-10 flex flex-col md:flex-row items-center gap-6 md:gap-8 border-t border-black/5">
          <div className="flex-1 space-y-1 text-center md:text-left">
            <span className="text-[10px] font-black text-[#D84040] uppercase tracking-[0.4em]">Final_Commit_Ready</span>
            <p className="text-[10px] md:text-[11px] font-bold text-black/20 uppercase tracking-widest leading-relaxed break-words-industrial">Ensure all data streams are synchronized before deploying to global archives.</p>
          </div>

          <button
            type="submit"
            className='group relative w-full md:w-auto px-6 md:px-12 py-4 md:py-5 overflow-hidden rounded-xl md:rounded-[2rem] bg-[#1D1616] border border-[#D84040]/10 shadow-2xl hover:shadow-[#D84040]/10 transition-all duration-500'
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#D84040] to-[#1D1616] translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
            <div className="relative z-10 flex items-center justify-center gap-2 md:gap-3">
              <ShieldCheck size={18} className="text-[#D84040] group-hover:text-white transition-colors shrink-0" />
              <span className="text-[10px] md:text-sm font-black italic uppercase tracking-widest text-white">Deploy_Module_Archive</span>
            </div>
          </button>
        </div>
      </form>

      {/* 📟 Tactical Add Lecture Modal */}
      <AnimatePresence>
        {showPopup && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPopup(false)}
              className="absolute inset-0 bg-[#1D1616]/60 backdrop-blur-md"
            ></motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              className="relative w-full max-w-lg bg-white border border-black/5 rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden p-6 md:p-12"
            >
              <button
                onClick={() => setShowPopup(false)}
                className="absolute top-6 right-6 md:top-8 md:right-8 p-2 text-black/20 hover:text-[#D84040] transition-colors"
              >
                <X size={20} />
              </button>

              <div className="space-y-6 md:space-y-8">
                <header className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Plus size={12} className="text-[#D84040]" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black/40">Initialize_Stream</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter text-[#1D1616]">Input_Nodal_Data</h2>
                </header>

                <div className="space-y-4 md:space-y-6">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-black/30 uppercase tracking-widest ml-1">Stream_Identity</label>
                    <input
                      type="text"
                      placeholder="e.g. Core_Handshake_Logic"
                      className="w-full bg-[#F5F5F7] border border-black/5 rounded-xl md:rounded-2xl p-4 text-xs md:text-sm font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all"
                      value={lectureDetails.lectureTitle}
                      onChange={(e) => setLectureDetails({ ...lectureDetails, lectureTitle: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-black/30 uppercase tracking-widest ml-1">Duration (MS)</label>
                      <input
                        type="number"
                        placeholder="60"
                        className="w-full bg-[#F5F5F7] border border-black/5 rounded-xl md:rounded-2xl p-4 text-xs md:text-sm font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all"
                        value={lectureDetails.lectureDuration}
                        onChange={(e) => setLectureDetails({ ...lectureDetails, lectureDuration: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-black/30 uppercase tracking-widest ml-1">Public_Node</label>
                      <div
                        onClick={() => setLectureDetails({ ...lectureDetails, isPreviewFree: !lectureDetails.isPreviewFree })}
                        className={`w-full h-[48px] md:h-[54px] rounded-xl md:rounded-2xl flex items-center justify-between px-4 md:px-5 cursor-pointer transition-all ${lectureDetails.isPreviewFree ? 'bg-green-500/10 border-green-500/30' : 'bg-black/5 border-black/5'}`}
                      >
                        <span className={`text-[9px] md:text-[10px] font-black uppercase tracking-widest ${lectureDetails.isPreviewFree ? 'text-green-600' : 'text-black/30'}`}>
                          {lectureDetails.isPreviewFree ? 'UNLOCKED' : 'LOCKED'}
                        </span>
                        {lectureDetails.isPreviewFree ? <Unlock size={14} className="text-green-600" /> : <Lock size={14} className="text-black/20" />}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-black/30 uppercase tracking-widest ml-1">Archive_Link_URL</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="https://node.hecademy.io/..."
                        className="w-full bg-[#F5F5F7] border border-black/5 rounded-xl md:rounded-2xl p-4 pl-10 md:pl-12 text-xs md:text-sm font-black italic tracking-tight outline-none focus:border-[#D84040]/30 transition-all"
                        value={lectureDetails.lectureUrl}
                        onChange={(e) => setLectureDetails({ ...lectureDetails, lectureUrl: e.target.value })}
                      />
                      <LinkIcon size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-black/20" />
                    </div>
                  </div>
                </div>

                <button
                  type='button'
                  className="w-full py-4 md:py-5 bg-[#1D1616] text-white rounded-xl md:rounded-2xl text-[9px] md:text-[11px] font-black uppercase tracking-widest md:tracking-[0.4em] hover:bg-[#D84040] shadow-xl hover:shadow-red-500/10 transition-all active:scale-95"
                  onClick={addLecture}
                >
                  Confirm_Stream_Integrity
                </button>
              </div>
            </motion.div>
          </div>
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

export default AddCourse;

