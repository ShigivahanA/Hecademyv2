import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import YouTube from "react-youtube";
import { assets } from "../../assets/assets";
import { useParams } from "react-router-dom";
import humanizeDuration from "humanize-duration";
import axios from "axios";
import { toast } from "../../context/ToastContext";
import Footer from "../../components/student/Footer";
import Loading from "../../components/student/Loading";
import jsPDF from "jspdf";
import Discussion from "../../components/student/Discussion";
import QuizPanel from "../../components/student/QuizPanel";
import {
  Menu,
  X,
  CheckCircle,
  ChevronRight,
  ChevronDown,
  Play,
  Lock,
  Trophy,
  Download,
  Star,
  Activity,
  Cpu,
  Terminal,
  Zap,
  Layout,
  Maximize2,
  Clock,
  ShieldCheck,
  Award
} from "lucide-react";
import Confetti from "react-confetti";
import Rating from "../../components/student/Rating";
import { motion, AnimatePresence } from "framer-motion";

const Player = () => {
  const {
    enrolledCourses,
    backendUrl,
    getToken,
    userData,
    fetchUserEnrolledCourses,
    generateCertificateForCourse,
    certificates,
    navigate,
    loadingUser,
    setUserData,
    currency,
    calculateChapterTime,
    calculateCourseDuration,
    calculateRating,
    calculateNoOfLectures,
    isEducator,
  } = useContext(AppContext);

  const { courseId } = useParams();
  const [courseData, setCourseData] = useState(null);
  const [progressData, setProgressData] = useState(null);
  const [openSections, setOpenSections] = useState({});
  const [playerData, setPlayerData] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showQuiz, setShowQuiz] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [initialRating, setInitialRating] = useState(0);
  const [hasRated, setHasRated] = useState(false);
  const [certificateReady, setCertificateReady] = useState(false);
  const [isGeneratingCert, setIsGeneratingCert] = useState(false);
  const [localActivityLog, setLocalActivityLog] = useState([]);

  // ======================================================
  // Fetch and setup (LOGIC UNTOUCHED)
  // ======================================================
  const getCourseData = () => {
    enrolledCourses.forEach((course) => {
      if (course._id === courseId) {
        setCourseData(course);
        const userRating = course.courseRatings.find(
          (item) => item.userId === userData._id
        );
        if (userRating) {
          setInitialRating(userRating.rating);
          setHasRated(true);
        }
      }
    });
  };

  useEffect(() => {
    if (!userData) return;
    if (enrolledCourses.length > 0) getCourseData();
  }, [enrolledCourses, userData]);

  useEffect(() => {
    if (!loadingUser && !userData) navigate("/");
  }, [userData, loadingUser, navigate]);

  useEffect(() => {
    const refresh = async () => {
      const token = await getToken();
      const { data } = await axios.get(`${backendUrl}/api/user/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.success && data.user) {
        setUserData(data.user);
        setLocalActivityLog([...data.user.activityLog]);
      }
    };
    refresh();
  }, [showQuiz]);


  // ======================================================
  // Fetch progress data (LOGIC UNTOUCHED)
  // ======================================================
  const getCourseProgress = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.post(
        backendUrl + "/api/user/get-course-progress",
        { courseId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (data.success) setProgressData(data.progressData);
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ======================================================
  // Mark lecture completed (LOGIC UNTOUCHED)
  // ======================================================
  const markLectureAsCompleted = async (lectureId) => {
    if (!userData || !courseData) return;
    try {
      const token = await getToken();
      const lecture = courseData.courseContent
        .flatMap((ch) => ch.chapterContent)
        .find((lec) => lec.lectureId === lectureId);
      const lectureDuration = lecture?.lectureDuration || 0;
      const { data } = await axios.post(
        backendUrl + "/api/user/update-course-progress",
        { courseId, lectureId, duration: lectureDuration },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success(data.message);
        setShowConfetti(true);
        await getCourseProgress();

        const totalLectures = courseData.courseContent.reduce(
          (t, ch) => t + ch.chapterContent.length,
          0
        );
        const updatedCompleted =
          data.updatedProgress?.lectureCompleted?.length ||
          progressData?.lectureCompleted?.length + 1;

        if (updatedCompleted >= totalLectures) {
          setShowConfetti(true);
          toast.success("You’ve completed all lectures! 🎉 Redirecting to feedback...");

          setTimeout(() => {
            navigate(`/feedback/${courseId}`);
          }, 2500);
        }

        setTimeout(() => setShowConfetti(false), 4000);
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ======================================================
  // Download Certificate PDF (LOGIC UNTOUCHED)
  // ======================================================
  const downloadCertificatePDF = (course, user, certificate) => {
    const userName = user?.name || "Student";
    const courseName = course?.courseTitle || "Unnamed Course";
    const rawDate = new Date(certificate?.issueDate || Date.now());
    const issueDate = `${rawDate.getDate()}-${rawDate.getMonth() + 1}-${rawDate.getFullYear()}`;
    const verifyLink = `${window.location.origin}/verify/${certificate?.certificateId}`;
    const doc = new jsPDF("landscape", "pt", "a4");
    doc.addImage(assets.certificateTemplate, "PNG", 0, 0, 842, 595);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);
    doc.text(userName, 478, 265, { align: "center" });
    doc.setFontSize(22);
    doc.text(courseName, 475, 355, { align: "center" });
    doc.setFont("helvetica", "italic");
    doc.setFontSize(14);
    doc.text(issueDate, 270, 47, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(`Verify here: ${verifyLink}`, 475, 425, { align: "center" });
    doc.save(`${userName}_${courseName}_certificate.pdf`);
  };

  // ======================================================
  // Rating handler (LOGIC UNTOUCHED)
  // ======================================================
  const handleRate = async (rating) => {
    try {
      const token = await getToken();
      const { data } = await axios.post(
        backendUrl + "/api/user/add-rating",
        { courseId, rating },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (data.success) {
        toast.success("Thank you for rating!");
        setHasRated(true);
        fetchUserEnrolledCourses();
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ======================================================
  // Certificate tracking (LOGIC UNTOUCHED)
  // ======================================================
  useEffect(() => {
    if (userData) getCourseProgress();
  }, [userData]);

  useEffect(() => {
    if (
      progressData &&
      courseData &&
      userData &&
      progressData.lectureCompleted.length ===
      courseData.courseContent.reduce(
        (t, ch) => t + ch.chapterContent.length,
        0
      )
    ) {
      const certExists = certificates.some(
        (c) => c.courseId._id === courseData._id
      );
      if (!certExists) {
        setIsGeneratingCert(true);
        generateCertificateForCourse(courseData, userData);
        setCertificateReady(false);
        setTimeout(() => setIsGeneratingCert(false), 5000);
      } else {
        setCertificateReady(true);
      }
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  }, [progressData, courseData, userData, certificates]);

  // Utility (LOGIC UNTOUCHED)
  const toggleSection = (index) =>
    setOpenSections((prev) => ({ ...prev, [index]: !prev[index] }));

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const isCourseCompleted =
    progressData &&
    progressData.lectureCompleted.length ===
    courseData?.courseContent?.reduce(
      (total, chapter) => total + chapter.chapterContent.length,
      0
    );

  if (!userData || !courseData) return <Loading />;

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#F5F5F7] text-[#1D1616] font-sans selection:bg-[#D84040]/30 selection:text-[#1D1616]">
      {/* 🔮 Subtle Tactical Grid */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(#1D1616 1px, transparent 1px), linear-gradient(90deg, #1D1616 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-br from-white via-[#F5F5F7] to-[#D84040]/5"></div>

      {/* 🎉 Confetti Protocol */}
      {showConfetti && (
        <div className="fixed inset-0 z-[9999] pointer-events-none">
          <Confetti width={window.innerWidth} height={window.innerHeight} numberOfPieces={350} gravity={0.25} recycle={false} />
        </div>
      )}

      {/* 🛰️ RETRACTABLE TACTICAL SIDEBAR */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="fixed left-0 top-0 h-full w-[300px] sm:w-[380px] bg-white border-r border-black/5 z-[100] shadow-[30px_0_60px_rgba(0,0,0,0.1)] flex flex-col"
            >
              {/* Sidebar Header: Tactical Protocol */}
              <div className="p-6 border-b border-black/5 bg-[#F5F5F7]/30 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#D84040]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex justify-between items-center relative z-10">
                  <div className="flex flex-col">
                    <p className="text-[10px] font-black text-[#D84040] uppercase tracking-[0.4em] italic mb-1">Central_Sequence</p>
                    <h2 className="text-lg font-black italic uppercase tracking-tighter leading-tight max-w-[220px] truncate text-[#1D1616]">
                      {courseData.courseTitle}
                    </h2>
                  </div>
                  <button onClick={toggleSidebar} className="p-3 bg-black/5 border border-black/10 rounded-xl text-[#1D1616] hover:bg-[#D84040] hover:text-white transition-all active:scale-90">
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Sidebar Modules: Chapters & Lectures */}
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">

                {/* 📊 Synchronization Progress Node */}
                {progressData && (
                  <div className="p-5 bg-[#F5F5F7] border border-black/5 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3">
                      <Activity size={12} className="text-[#D84040] animate-pulse" />
                    </div>
                    <div className="flex justify-between items-end mb-4">
                      <div className="space-y-1">
                        <p className="text-[8px] font-black text-black/40 uppercase tracking-[0.3em]">Sync_Efficiency</p>
                        <p className="text-2xl font-black italic text-[#D84040] leading-none">
                          {Math.round((progressData.lectureCompleted.length / courseData.courseContent.reduce((t, ch) => t + ch.chapterContent.length, 0)) * 100)}%
                        </p>
                      </div>
                      <p className="text-[10px] font-bold text-black/60 mb-1">
                        {progressData.lectureCompleted.length} / {courseData.courseContent.reduce((t, ch) => t + ch.chapterContent.length, 0)} NODES
                      </p>
                    </div>
                    <div className="w-full bg-black/5 h-1.5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(progressData.lectureCompleted.length / courseData.courseContent.reduce((t, ch) => t + ch.chapterContent.length, 0)) * 100}%` }}
                        className="h-full bg-gradient-to-r from-[#1D1616] to-[#D84040] relative"
                      >
                        {/* Subtle pattern for texture */}
                        <div className="absolute inset-0 bg-white/10 opacity-20"></div>
                      </motion.div>
                    </div>
                  </div>
                )}

                {/* 📡 CHAPTER REGISTRY */}
                <div className="space-y-3">
                  {courseData.courseContent.map((chapter, index) => (
                    <div key={index} className="border border-black/5 rounded-2xl overflow-hidden bg-white shadow-sm">
                      <button
                        onClick={() => toggleSection(index)}
                        className="w-full flex justify-between items-center p-4 hover:bg-[#F5F5F7] transition-all group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-lg bg-black/5 border border-black/10 flex items-center justify-center group-hover:border-[#D84040]/50 transition-all font-black text-xs italic text-black/40 group-hover:text-black">
                            {index + 1}
                          </div>
                          <span className="text-[11px] font-black uppercase tracking-widest text-[#1D1616] text-left leading-relaxed">
                            {chapter.chapterTitle}
                          </span>
                        </div>
                        <ChevronDown size={16} className={`text-black/20 transition-transform duration-500 ${openSections[index] ? 'rotate-180 text-[#D84040]' : ''}`} />
                      </button>

                      <AnimatePresence>
                        {openSections[index] && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden border-t border-black/5 bg-[#F5F5F7]/30"
                          >
                            <div className="p-3 space-y-1">
                              {chapter.chapterContent.map((lecture, i) => {
                                const isSelected = playerData?.lectureId === lecture.lectureId;
                                const isCompleted = progressData?.lectureCompleted?.some(lec => lec.lectureId === lecture.lectureId);

                                return (
                                  <button
                                    key={i}
                                    onClick={() => {
                                      setShowQuiz(null);
                                      setPlayerData({ ...lecture, chapter: index + 1, lecture: i + 1 });
                                      setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
                                      toggleSidebar();
                                    }}
                                    className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all group relative overflow-hidden
                                      ${isSelected ? 'bg-white border border-[#D84040]/20 shadow-md' : 'hover:bg-white'}
                                    `}
                                  >
                                    <div className="relative z-10 flex-1 flex flex-col items-start gap-1">
                                      <div className="flex items-center gap-2">
                                        {isCompleted ? <CheckCircle size={12} className="text-green-500" /> : <Play size={12} className={isSelected ? 'text-[#D84040]' : 'text-black/20'} />}
                                        <span className={`text-[10px] font-bold uppercase tracking-widest text-left leading-tight ${isSelected ? 'text-[#1D1616]' : 'text-black/50 group-hover:text-black/80'}`}>
                                          {lecture.lectureTitle}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-3 pl-5 opacity-40">
                                        <Clock size={10} />
                                        <span className="text-[8px] font-bold">{humanizeDuration(lecture.lectureDuration * 60 * 1000, { units: ["m"], round: true })}</span>
                                      </div>
                                    </div>

                                    {/* Selection Glow */}
                                    {isSelected && (
                                      <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#D84040] shadow-[0_0_10px_rgba(216,64,64,0.3)]"></div>
                                    )}
                                  </button>
                                );
                              })}

                              {/* ✅ TACTICAL CHAPTER QUIZ */}
                              {(() => {
                                const hasPassedQuiz = userData?.activityLog?.some(log => {
                                  const logCourseId = typeof log.courseId === "object" ? log.courseId?._id || log.courseId?.$oid : log.courseId;
                                  return log.action === "completed_quiz" && logCourseId === courseId && log.details?.chapterId === chapter.chapterId && log.details?.passed === true;
                                }) ?? false;

                                const isInProgress = showQuiz === chapter.chapterId;

                                return (
                                  <div className="pt-3 px-1">
                                    <button
                                      onClick={() => {
                                        setPlayerData(null);
                                        setShowQuiz(chapter.chapterId);
                                        setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
                                        toggleSidebar();
                                      }}
                                      disabled={isInProgress}
                                      className={`w-full p-4 rounded-2xl flex items-center justify-between transition-all duration-300 group
                                        ${hasPassedQuiz
                                          ? 'bg-green-500/5 border border-green-500/20 text-green-600'
                                          : isInProgress
                                            ? 'bg-[#D84040]/10 border border-[#D84040]/30 animate-pulse text-[#D84040]'
                                            : 'bg-white border border-black/5 text-black/40 hover:border-[#D84040]/50 hover:text-black shadow-sm'}
                                      `}
                                    >
                                      <div className="flex items-center gap-3">
                                        <ShieldCheck size={16} />
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] italic">
                                          {isInProgress ? 'Syncing_Intelligence...' : hasPassedQuiz ? 'Nodal_Verified' : 'Intelligence_Check'}
                                        </span>
                                      </div>
                                      <Maximize2 size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </button>
                                  </div>
                                );
                              })()}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Overlay Glass */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleSidebar}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[90]"
            />
          </>
        )}
      </AnimatePresence>

      {/* 🚢 MAIN OPERATIONAL ZONE */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">

        {/* 📟 Tactical Header HUD */}
        <header className="h-20 flex justify-between items-center px-6 lg:px-12 border-b border-black/5 bg-white/80 backdrop-blur-xl relative z-40 shrink-0 shadow-sm">
          <div className="flex items-center gap-8">
            <button
              onClick={toggleSidebar}
              className="group relative flex items-center gap-4 px-5 py-2.5 bg-[#F5F5F7] border border-black/5 rounded-2xl hover:bg-[#D84040]/10 hover:border-[#D84040]/30 transition-all active:scale-95"
            >
              <Menu size={20} className="text-[#D84040]" />
              <span className="hidden sm:inline text-[10px] font-black uppercase tracking-[0.3em] font-sans text-black/60">Module_Index</span>
            </button>

            <div className="h-6 w-px bg-black/10 hidden md:block"></div>

            <div className="flex flex-col">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D84040] animate-ping"></div>
                <h1 className="text-sm lg:text-base font-black italic uppercase tracking-tight text-[#1D1616] truncate max-w-[200px] lg:max-w-[400px]">
                  {courseData.courseTitle}
                </h1>
              </div>
              <p className="text-[8px] font-bold text-black/30 uppercase tracking-[0.5em] mt-1 pl-4 uppercase leading-none">Operation: Synchronize_Cognition</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden xl:flex flex-col items-end opacity-20">
              <p className="text-[9px] font-black tracking-widest">Session_Protocol: [G-MODE]</p>
              <p className="text-[8px] font-bold font-mono tracking-tighter mt-1">ID: 0x88F...BC2</p>
            </div>
          </div>
        </header>

        {/* 🌌 SCROLLABLE BATTLEGROUND */}
        <main className="flex-1 overflow-y-auto custom-scrollbar relative z-10">

          <div className="max-w-[1600px] mx-auto p-4 sm:p-6 md:p-8 lg:p-12">
            <AnimatePresence mode="wait">
              {showQuiz ? (
                <motion.div
                  key="quiz"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  className="w-full"
                >
                  <QuizPanel
                    courseId={courseId}
                    chapterId={showQuiz}
                    onClose={() => setShowQuiz(null)}
                    onPass={async () => {
                      toast.success("Intelligence Sequence Verified!");
                      await fetchUserEnrolledCourses();
                      await getCourseProgress();
                      const token = await getToken();
                      const { data } = await axios.get(`${backendUrl}/api/user/profile`, {
                        headers: { Authorization: `Bearer ${token}` },
                      });
                      if (data.success && data.user) {
                        setUserData(data.user);
                        setLocalActivityLog([...data.user.activityLog]);
                      }
                    }}
                  />
                </motion.div>
              ) : playerData ? (
                <motion.div
                  key="player"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-12"
                >
                  {/* 📺 Nodal Player Terminal */}
                  <div className="relative group">
                    <div className="absolute inset-[-2px] bg-gradient-to-r from-[#D84040]/0 via-[#D84040]/10 to-[#D84040]/0 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                    <div className="relative aspect-video w-full max-w-6xl mx-auto rounded-[2rem] overflow-hidden border border-black/5 shadow-[0_40px_100px_rgba(0,0,0,0.1)] bg-black">
                      <YouTube
                        className="w-full h-full"
                        iframeClassName="w-full h-full"
                        videoId={playerData.lectureUrl.split("/").pop()}
                      />
                      {/* Static HUD Overlay (Purely visual) */}
                      <div className="absolute top-8 left-8 p-4 text-[#D84040]/60 font-mono text-[10px] pointer-events-none hidden lg:block uppercase">
                        <p>STREAM_ACTIVE</p>
                        <p>BUFF: 100%</p>
                        <p>ID: {playerData.lectureId.slice(0, 8)}</p>
                      </div>
                    </div>
                  </div>

                  {/* 🎮 Operational Interface Controls */}
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 bg-white border border-black/5 p-8 rounded-[2.5rem] shadow-sm">
                    <div className="space-y-3">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-1 bg-[#D84040]"></div>
                        <p className="text-[10px] font-black text-[#D84040] uppercase tracking-[0.5em] italic leading-none">Node_Active: {playerData.chapter}.{playerData.lecture}</p>
                      </div>
                      <h2 className="text-2xl lg:text-3xl font-black italic uppercase tracking-tighter text-[#1D1616]">
                        {playerData.lectureTitle}
                      </h2>
                      <div className="flex items-center gap-6 text-black/30 text-[10px] font-bold uppercase tracking-widest pt-2">
                        <div className="flex items-center gap-2"><Clock size={14} className="text-[#D84040]" /> {humanizeDuration(playerData.lectureDuration * 60 * 1000, { units: ["m"], round: true })}</div>
                        <div className="flex items-center gap-2"><Cpu size={14} className="text-[#D84040]" /> Nodal_Stream_Verified</div>
                      </div>
                    </div>

                    <button
                      onClick={() => markLectureAsCompleted(playerData.lectureId)}
                      className={`group relative px-10 py-5 rounded-[2rem] transition-all duration-500 overflow-hidden active:scale-95
                           ${progressData?.lectureCompleted?.some(lec => lec.lectureId === playerData.lectureId)
                          ? 'bg-[#F5F5F7] text-green-600 border border-green-200 cursor-default'
                          : 'bg-[#D84040] text-white hover:bg-red-600 shadow-xl shadow-red-900/10'}
                         `}
                    >
                      <div className="relative z-10 flex items-center gap-3">
                        {progressData?.lectureCompleted?.some(lec => lec.lectureId === playerData.lectureId)
                          ? <><CheckCircle size={20} /> <span className="text-xs font-black uppercase tracking-[0.2em] italic">Sequence_Confirmed</span></>
                          : <><Terminal size={20} /> <span className="text-xs font-black uppercase tracking-[0.2em] italic">Confirm_Operational_Completion</span></>
                        }
                      </div>
                      <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                    </button>
                  </div>

                  {/* 💬 Intelligence Exchange Thread */}
                  <div className="pt-12 border-t border-black/5">
                    <div className="flex items-center gap-4 mb-10">
                      <div className="w-8 h-8 rounded-lg bg-[#D84040]/5 border border-[#D84040]/20 flex items-center justify-center">
                        <Zap size={16} className="text-[#D84040]" />
                      </div>
                      <h3 className="text-xl font-black italic uppercase tracking-tighter text-[#1D1616]">Nodal_Intelligence_Feed</h3>
                    </div>
                    {/* Container for discussion for contrast */}
                    <div className="bg-[#1D1616] p-8 rounded-[3rem] shadow-2xl overflow-hidden relative">
                      <Discussion courseId={courseId} lectureId={playerData.lectureId} />
                    </div>
                  </div>
                </motion.div>
              ) : (
                // 🏠 INITIAL LANDING / HOME VIEW
                <motion.div
                  key="home"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col gap-12"
                >
                  {/* 📟 TIER 1: Advanced Command Briefing HUD */}
                  <div className="w-full">
                    <div className="bg-white border border-black/5 p-6 md:p-10 lg:p-14 rounded-[2.5rem] md:rounded-[3.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.02)] relative overflow-hidden group">
                      {/* Industrial Framing */}
                      <div className="absolute top-0 left-0 w-full h-1 bg-[#D84040]"></div>
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#D8404010,transparent)] pointer-events-none"></div>

                      <div className="relative z-10 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-8 md:gap-12">
                        {/* 🆔 Identity Sequence Sector */}
                        <div className="space-y-6 md:space-y-8 flex-1 w-full">
                          <div className="flex flex-wrap items-center gap-3 md:gap-5">
                            <div className="px-3 py-1 bg-[#D84040] text-white text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] italic leading-none rounded-sm">
                              Mission_Protocol: Active
                            </div>
                            <div className="h-px w-8 md:w-12 bg-black/10"></div>
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                              <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-black/30">Link_Confirmed</span>
                            </div>
                          </div>

                          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black italic uppercase tracking-tighter text-[#1D1616] leading-[0.9] md:leading-[0.85] max-w-4xl break-words">
                            {courseData.courseTitle}
                          </h1>

                          <div className="flex flex-wrap items-center gap-3 md:gap-4">
                            <div className="flex items-center gap-2 md:gap-3 px-3 md:px-4 py-1.5 md:py-2 bg-[#F5F5F7] rounded-xl md:rounded-2xl border border-black/5">
                              <ShieldCheck size={12} className="text-green-500 md:w-[14px] md:h-[14px]" />
                              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.1em] md:tracking-[0.2em] text-[#1D1616]">SYSTEM_STABLE</span>
                            </div>
                            <div className="flex items-center gap-2 md:gap-3 px-3 md:px-4 py-1.5 md:py-2 bg-[#F5F5F7] rounded-xl md:rounded-2xl border border-black/5">
                              <Terminal size={12} className="text-[#D84040] md:w-[14px] md:h-[14px]" />
                              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.1em] md:tracking-[0.2em] text-[#1D1616]">ID: 0x{courseId.slice(-6).toUpperCase()}</span>
                            </div>
                          </div>
                        </div>

                        {/* 📊 Operational Metrics Matrix */}
                        <div className="grid grid-cols-2 gap-3 md:gap-4 w-full xl:w-auto xl:min-w-[320px]">
                          <MicroStat icon={<Clock size={16} />} label="Duration" value={calculateCourseDuration(courseData)} />
                          <MicroStat icon={<Play size={16} />} label="Nodes" value={`${calculateNoOfLectures(courseData)} Sequences`} />
                          <MicroStat icon={<Star size={16} />} label="Rating" value={`${calculateRating(courseData)}.0 / 5.0`} />
                          <MicroStat icon={<ShieldCheck size={16} />} label="Registry" value="Nodal_Public" />
                        </div>
                      </div>

                      {/* Animated High-Frequency Scanline */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D84040]/5 to-transparent w-full h-[40%] animate-scan opacity-30 pointer-events-none"></div>
                    </div>
                  </div>

                  {/* 🎮 TIER 2: Asymmetrical Command Grid */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 md:gap-12">
                    {/* Left Frame: Visual Asset & Briefing */}
                    <div className="xl:col-span-7 space-y-8">
                      {/* 🖼️ High-Fidelity Thumbnail Node */}
                      <div className="group relative rounded-[2rem] md:rounded-[3.5rem] overflow-hidden border border-black/10 shadow-[0_40px_80px_rgba(0,0,0,0.06)] bg-white">
                        <img src={courseData.courseThumbnail} alt={courseData.courseTitle} className="w-full object-cover aspect-video group-hover:scale-105 transition-transform duration-1000" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1D1616]/40 via-transparent to-transparent"></div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
                          <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-[#D84040] shadow-[0_0_50px_#D84040] flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
                            <Play size={24} className="text-white fill-white translate-x-1 md:w-8 md:h-8" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6 md:p-10 bg-white border border-black/5 rounded-[2rem] md:rounded-[3.5rem] relative overflow-hidden shadow-sm">
                        <div className="flex items-center gap-4 mb-4 md:mb-6">
                          <Zap size={20} className="text-[#D84040]" />
                          <h3 className="text-lg md:text-xl font-black italic uppercase tracking-tighter">Mission_Briefing</h3>
                        </div>
                        <p className="text-black/50 text-[13px] md:text-sm leading-relaxed font-medium">
                          Initialize the neural synchronization sequence by selecting the first available node in the matrix.
                          Completion of all nodes is required for credential issuance.
                        </p>
                      </div>
                    </div>

                    {/* Right Frame: Chapter Sequence Registry */}
                    <div className="xl:col-span-5 space-y-8">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-2 h-10 bg-[#D84040]"></div>
                          <h2 className="text-3xl font-black italic uppercase tracking-tighter text-[#1D1616]">Sequence_Matrix</h2>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {courseData.courseContent.map((chapter, index) => (
                          <div key={index} className="group border border-black/5 rounded-[2.5rem] bg-white hover:bg-[#F5F5F7] transition-all overflow-hidden shadow-sm">
                            <button
                              onClick={() => toggleSection(index)}
                              className="w-full flex justify-between items-center p-8 text-left"
                            >
                              <div className="space-y-2">
                                <span className="text-[9px] font-black text-[#D84040] uppercase tracking-[0.4em] italic leading-none">Block_{String(index + 1).padStart(2, '0')}</span>
                                <h4 className="text-lg font-black italic uppercase tracking-tighter text-black/80 group-hover:text-black transition-colors">
                                  {chapter.chapterTitle}
                                </h4>
                              </div>
                              <ChevronRight size={20} className={`text-black/10 transition-all duration-500 ${openSections[index] ? 'rotate-90 text-[#D84040]' : ''}`} />
                            </button>

                            <AnimatePresence>
                              {openSections[index] && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="px-6 pb-6"
                                >
                                  <div className="bg-[#F5F5F7]/80 border border-black/5 rounded-2xl p-4 space-y-2">
                                    {chapter.chapterContent.map((lecture, i) => (
                                      <div
                                        key={i}
                                        onClick={() => {
                                          setPlayerData({ ...lecture, chapter: index + 1, lecture: i + 1 });
                                          setShowQuiz(null);
                                          setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
                                        }}
                                        className="flex justify-between items-center p-4 hover:bg-white rounded-xl cursor-pointer group/node shadow-sm transition-all"
                                      >
                                        <div className="flex items-center gap-4">
                                          <div className="w-6 h-6 rounded-md bg-black/5 border border-black/10 flex items-center justify-center group-hover/node:bg-[#D84040]/10 transition-all">
                                            <Play size={10} className="text-black/20 group-hover/node:text-[#D84040]" />
                                          </div>
                                          <span className="text-[11px] font-bold uppercase tracking-widest text-black/60 group-hover/node:text-black">
                                            {lecture.lectureTitle}
                                          </span>
                                        </div>
                                        <span className="text-[9px] font-mono opacity-30 mt-1">
                                          {humanizeDuration(lecture.lectureDuration * 60 * 1000, { units: ["m"], round: true })}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 🏆 MISSION ACCOMPLISHED READOUT (Certificate & Rating HUD) */}
            {!playerData && !showQuiz && isCourseCompleted && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center w-full mt-24 space-y-12 pb-24"
              >
                {/* Rating Control Terminal */}
                <div className="p-6 md:p-10 w-full max-w-4xl bg-white border border-black/5 rounded-[2rem] md:rounded-[3rem] relative overflow-hidden group shadow-sm">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D84040]/50 to-transparent"></div>

                  <div className="flex flex-col lg:flex-row justify-between items-center gap-8 md:gap-10 text-center lg:text-left">
                    <div className="space-y-4">
                      <div className="flex items-center justify-center lg:justify-start gap-4 text-[#D84040]">
                        <Terminal size={18} className="md:w-5 md:h-5" />
                        <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] italic leading-none">Intelligence_Evaluation</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-[#1D1616] break-words">
                        Submit_Sequence_Review
                      </h2>
                      <p className="text-[13px] md:text-sm font-medium text-black/40 max-w-sm mx-auto lg:mx-0">Evaluate the tactical effectiveness of this mission sequence to unlock final synchronization credentials.</p>
                    </div>

                    <div className="w-full lg:w-auto bg-[#1D1616] border border-white/10 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl">
                      <Rating initialRating={initialRating} onRate={handleRate} />
                      {!hasRated && (
                        <div className="mt-6 md:mt-8 pt-5 md:pt-6 border-t border-white/5 flex items-center justify-center gap-3 text-yellow-500/50">
                          <Lock size={12} className="md:w-3.5 md:h-3.5" />
                          <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest italic animate-pulse">Awaiting_Feedback_Release...</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* High-Fidelity Certificate Node (Keep professional in light mode) */}
                <div className="relative w-full max-w-4xl group">
                  <div className="absolute inset-[-20px] bg-gradient-to-br from-[#D84040]/10 via-[#8E1616]/5 to-transparent blur-[80px] rounded-full opacity-40 group-hover:opacity-60 transition-all duration-1000"></div>

                  <div className="relative text-center bg-white border border-black/5 rounded-[2.5rem] md:rounded-[3.5rem] p-8 md:p-16 lg:p-20 shadow-xl backdrop-blur-3xl overflow-hidden">
                    <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#D84040]/5 blur-[100px] rounded-full"></div>

                    <Award size={60} className="md:w-[80px] md:h-[80px] mx-auto text-[#D84040] drop-shadow-[0_0_15px_rgba(216,64,64,0.3)] mb-8 md:mb-10" />

                    <div className="space-y-4 md:space-y-6 relative z-10 text-center">
                      <p className="text-[9px] md:text-[10px] font-black text-[#D84040] uppercase tracking-[0.5em] md:tracking-[0.8em] italic">Command_Directive_Success</p>
                      <h1 className="text-2xl sm:text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-[#1D1616] leading-[1.1] md:leading-normal break-words">
                        Mission_Accomplished
                      </h1>
                      <div className="w-16 md:w-24 h-1 bg-[#D84040] mx-auto rounded-full mt-2 md:mt-4"></div>
                    </div>

                    <div className="mt-16 relative z-10">
                      {hasRated ? (
                        certificateReady ? (
                          <button
                            onClick={() => {
                              const cert = certificates.find(c => c.courseId._id === courseData._id);
                              if (cert) downloadCertificatePDF(courseData, userData, cert);
                            }}
                            className="group relative px-10 md:px-12 py-5 md:py-6 bg-[#D84040] text-white rounded-[1.5rem] md:rounded-[2.5rem] shadow-[0_20px_50px_rgba(216,64,64,0.2)] hover:-translate-y-1 transition-all active:scale-95 overflow-hidden"
                          >
                            <div className="relative z-10 flex items-center gap-3 md:gap-4">
                              <Download size={20} className="md:w-[24px] md:h-[24px] group-hover:translate-y-1 transition-transform" />
                              <span className="text-[12px] md:text-sm font-black uppercase tracking-[0.2em] md:tracking-[0.3em] italic">Deploy_Credential_PDF</span>
                            </div>
                            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                          </button>
                        ) : isGeneratingCert ? (
                          <div className="flex flex-col items-center gap-6">
                            <div className="w-12 h-12 rounded-full border-4 border-black/5 border-t-[#D84040] animate-spin"></div>
                            <p className="text-black/40 font-black uppercase tracking-[0.5em] italic animate-pulse text-[10px]">
                              Compiling_Nodal_Credentials...
                            </p>
                          </div>
                        ) : (
                          <div className="px-10 py-5 bg-black/5 rounded-2xl border border-black/5 inline-block">
                            <p className="text-black/40 font-black uppercase tracking-widest text-[10px] italic leading-none">Validation_Registry_Awaiting_Refresh</p>
                          </div>
                        )
                      ) : (
                        <div className="flex flex-col items-center gap-5">
                          <Lock size={32} className="text-black/10" />
                          <p className="text-black/30 text-xs font-black uppercase tracking-[0.4em] italic leading-relaxed max-w-[280px]">
                            Release_Synchronization_Review_to_Enable_Download_Protocol
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Micro Footer Readout */}
                    <div className="mt-16 md:mt-20 pt-8 md:pt-10 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 text-[8px] md:text-[9px] font-black text-black/20 uppercase tracking-[0.2em] md:tracking-[0.4em] italic text-center md:text-left">
                      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                        <span>VERIFY_KEY: AES_SHA256</span>
                        <div className="hidden md:block w-1 h-1 rounded-full bg-black/10"></div>
                        <span>ENCRYPT: ON</span>
                      </div>
                      <p>Certified_by_Hecademy_OS</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* 🏁 Mission Archive Footer */}
          <div className="mt-24">
            <Footer />
          </div>
        </main>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0, 0, 0, 0.05); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(216, 64, 64, 0.2); }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin 20s linear infinite; }
      `}</style>
    </div>
  );
};

const StatNode = ({ icon, label, value }) => (
  <div className="p-5 bg-white border border-black/5 rounded-2xl hover:border-[#D84040]/30 hover:shadow-md transition-all group">
    <div className="flex items-center gap-3 text-[#D84040] mb-3 opacity-40 group-hover:opacity-100 transition-all">
      {icon}
      <span className="text-[8px] font-black uppercase tracking-widest leading-none">{label}</span>
    </div>
    <p className="text-base font-black italic text-[#1D1616]/80 group-hover:text-[#1D1616] transition-colors">{value}</p>
  </div>
);

const MicroStat = ({ icon, label, value }) => (
  <div className="px-3 md:px-4 py-2.5 md:py-3 bg-[#F5F5F7] border border-black/5 rounded-xl md:rounded-2xl group hover:border-[#D84040]/30 transition-all">
    <div className="flex items-center gap-2 mb-1 opacity-40 group-hover:opacity-100 transition-all text-[#D84040]">
      {React.cloneElement(icon, { size: 12, className: "md:w-[16px] md:h-[16px]" })}
      <span className="text-[6px] md:text-[7px] font-black uppercase tracking-[0.15em] md:tracking-[0.2em] leading-none">{label}</span>
    </div>
    <p className="text-[10px] md:text-[11px] font-black italic text-[#1D1616] truncate leading-none">{value}</p>
  </div>
);

export default Player;

