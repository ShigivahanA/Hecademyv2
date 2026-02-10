import React, { useContext, useEffect, useState, useRef } from "react";
import { AppContext } from "../../context/AppContext";
import YouTube from "react-youtube";
import { assets } from "../../assets/assets";
import { useParams, useNavigate } from "react-router-dom";
import humanizeDuration from "humanize-duration";
import axios from "axios";
import { toast } from "../../context/ToastContext";
import Loading from "../../components/student/Loading";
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
    Award,
    Database,
    Layers,
    ArrowLeft,
    Check
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LessonPlayer = () => {
    const { courseId, lectureId } = useParams();
    const navigate = useNavigate();
    const {
        enrolledCourses,
        backendUrl,
        getToken,
        userData,
        fetchUserEnrolledCourses,
        setUserData,
        calculateNoOfLectures
    } = useContext(AppContext);

    const [courseData, setCourseData] = useState(null);
    const [progressData, setProgressData] = useState(null);
    const [openSections, setOpenSections] = useState({});
    const [playerData, setPlayerData] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [showQuiz, setShowQuiz] = useState(null);
    const scrollRef = useRef(null);

    // Fetch Course and Progress
    const getCourseData = () => {
        const course = enrolledCourses.find(c => c._id === courseId);
        if (course) {
            setCourseData(course);
            let foundLecture = null;
            course.courseContent.forEach((chapter, cIdx) => {
                chapter.chapterContent.forEach((lecture, lIdx) => {
                    if (lecture.lectureId === lectureId) {
                        foundLecture = { ...lecture, chapter: cIdx + 1, lecture: lIdx + 1, chapterId: chapter.chapterId };
                    }
                });
                // Initialize open sections if not set
                if (openSections[cIdx] === undefined) {
                    setOpenSections(prev => ({ ...prev, [cIdx]: true }));
                }
            });
            setPlayerData(foundLecture);
        }
    };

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

    useEffect(() => {
        if (enrolledCourses.length > 0) getCourseData();
    }, [enrolledCourses, courseId, lectureId]);

    useEffect(() => {
        if (userData) getCourseProgress();
    }, [userData, courseId]);

    // 🎯 Ensure page starts at the top on new lesson or quiz
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo(0, 0);
        }
    }, [lectureId, showQuiz]);

    const markLectureAsCompleted = async (lecId) => {
        if (!userData || !courseData) return;
        try {
            const token = await getToken();
            const lecture = courseData.courseContent
                .flatMap((ch) => ch.chapterContent)
                .find((lec) => lec.lectureId === lecId);
            const lectureDuration = lecture?.lectureDuration || 0;
            const { data } = await axios.post(
                backendUrl + "/api/user/update-course-progress",
                { courseId, lectureId: lecId, duration: lectureDuration },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (data.success) {
                toast.success("Lesson Completed!");
                await getCourseProgress();
            } else toast.error(data.message);
        } catch (error) {
            toast.error(error.message);
        }
    };

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    const toggleSection = (index) =>
        setOpenSections((prev) => ({ ...prev, [index]: !prev[index] }));

    const handleNextLesson = () => {
        let allLectures = [];
        courseData.courseContent.forEach(chapter => {
            chapter.chapterContent.forEach(lecture => {
                allLectures.push(lecture);
            });
        });

        const currentIndex = allLectures.findIndex(l => l.lectureId === lectureId);
        if (currentIndex !== -1 && currentIndex < allLectures.length - 1) {
            const nextLecture = allLectures[currentIndex + 1];
            setShowQuiz(null);
            navigate(`/lesson/${courseId}/${nextLecture.lectureId}`);
            if (scrollRef.current) scrollRef.current.scrollTo(0, 0);
        } else {
            toast.info("End of content reached.");
        }
    };

    const getNextLessonTitle = () => {
        let allLectures = [];
        courseData.courseContent.forEach(chapter => {
            chapter.chapterContent.forEach(lecture => {
                allLectures.push(lecture);
            });
        });

        const currentIndex = allLectures.findIndex(l => l.lectureId === lectureId);
        if (currentIndex !== -1 && currentIndex < allLectures.length - 1) {
            return allLectures[currentIndex + 1].lectureTitle;
        }
        return "End of Course";
    };

    // Helper for quiz completion check
    const isQuizPassed = (chId) => {
        return userData?.activityLog?.some(log => {
            const logCourseId = typeof log.courseId === "object" ? log.courseId?._id || log.courseId?.$oid : log.courseId;
            return log.action === "completed_quiz" && logCourseId === courseId && log.details?.chapterId === chId && log.details?.passed === true;
        }) ?? false;
    };

    if (!userData || !courseData || !playerData) return <Loading />;

    return (
        <div className="flex h-screen bg-[#B0E0E6]/10 text-[#4B87F8] overflow-hidden selection:bg-[#4B87F8]/10">

            {/* 🛰️ PREMIUM SIDEBAR */}
            <motion.aside
                initial={false}
                animate={{ width: isSidebarOpen ? (window.innerWidth < 1024 ? "100%" : "400px") : "0px" }}
                className={`flex-shrink-0 bg-white border-r-[6px] border-[#4B87F8]/5 z-50 overflow-hidden flex flex-col relative
                  ${window.innerWidth < 1024 && isSidebarOpen ? 'fixed inset-0 w-full' : ''}
                `}
            >
                {/* Sidebar Header */}
                <div className="p-8 border-b-4 border-[#4B87F8]/5 bg-[#B0E0E6]/5 shrink-0">
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center justify-between">
                            <button
                                onClick={() => navigate(`/player/${courseId}`)}
                                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/40 hover:text-[#4B87F8] transition-all group"
                            >
                                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                                <span className="mt-0.5">Exit Player</span>
                            </button>
                            <button onClick={toggleSidebar} className="lg:hidden p-2 text-[#4B87F8]">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-[2px] bg-[#4B87F8]"></div>
                                <p className="text-[10px] font-black text-[#4B87F8] uppercase tracking-[0.5em] italic opacity-40">Lessons</p>
                            </div>
                            <h2 className="text-2xl font-black italic uppercase tracking-tighter leading-[0.9] text-[#4B87F8]">
                                {courseData.courseTitle}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Modules Navigation */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
                    {courseData.courseContent.map((chapter, index) => (
                        <div key={index} className="space-y-3">
                            <button
                                onClick={() => toggleSection(index)}
                                className={`w-full flex justify-between items-center p-5 rounded-2xl transition-all border-2 
                                  ${openSections[index] ? 'bg-[#4B87F8] text-white border-[#4B87F8] shadow-lg' : 'bg-[#B0E0E6]/5 border-[#4B87F8]/10 text-[#4B87F8] hover:border-[#4B87F8]/30'}
                                `}
                            >
                                <div className="flex items-center gap-4 text-left">
                                    <span className="text-xs font-black italic opacity-60">0{index + 1}</span>
                                    <span className="text-[11px] font-black uppercase tracking-widest leading-none truncate max-w-[200px]">
                                        {chapter.chapterTitle}
                                    </span>
                                </div>
                                <ChevronDown size={16} className={`transition-transform duration-500 ${openSections[index] ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {openSections[index] && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="overflow-hidden space-y-2 pl-4 border-l-2 border-[#4B87F8]/10"
                                    >
                                        {chapter.chapterContent.map((lecture, i) => {
                                            const isSelected = lecture.lectureId === lectureId && !showQuiz;
                                            const isCompleted = progressData?.lectureCompleted?.some(lec => lec.lectureId === lecture.lectureId);

                                            return (
                                                <button
                                                    key={i}
                                                    onClick={() => {
                                                        setShowQuiz(null);
                                                        if (window.innerWidth < 1024) setIsSidebarOpen(false);
                                                        navigate(`/lesson/${courseId}/${lecture.lectureId}`);
                                                    }}
                                                    className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all group border-2
                                                      ${isSelected ? 'bg-white border-[#4B87F8] shadow-md' : 'bg-white/40 border-transparent hover:bg-white hover:border-[#4B87F8]/10'}
                                                    `}
                                                >
                                                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 
                                                      ${isCompleted ? 'bg-green-500 border-green-500 text-white' : isSelected ? 'bg-[#4B87F8]/10 border-[#4B87F8] text-[#4B87F8]' : 'bg-white border-[#4B87F8]/10 text-[#4B87F8]/20'}
                                                    `}>
                                                        {isCompleted ? <Check size={12} strokeWidth={4} /> : isSelected ? <Play size={10} className="fill-current" /> : <Play size={10} />}
                                                    </div>
                                                    <div className="flex flex-col items-start min-w-0">
                                                        <span className={`text-[10px] font-black uppercase tracking-widest truncate w-full ${isSelected ? 'text-[#4B87F8]' : 'text-[#4B87F8]/50'}`}>
                                                            {lecture.lectureTitle}
                                                        </span>
                                                        <span className="text-[8px] font-bold opacity-30 uppercase tracking-widest mt-0.5">{humanizeDuration(lecture.lectureDuration * 60 * 1000, { units: ["m"], round: true })}</span>
                                                    </div>
                                                </button>
                                            );
                                        })}

                                        {/* 🧠 SMART QUIZ NODE */}
                                        <button
                                            onClick={() => {
                                                setShowQuiz(chapter.chapterId);
                                                if (window.innerWidth < 1024) setIsSidebarOpen(false);
                                                window.scrollTo(0, 0);
                                            }}
                                            className={`w-full p-4 rounded-xl flex items-center gap-4 transition-all border-2 
                                              ${isQuizPassed(chapter.chapterId)
                                                    ? 'bg-green-500/10 border-green-500/20 text-green-600'
                                                    : showQuiz === chapter.chapterId
                                                        ? 'bg-[#FFD700] border-[#FFD700] text-[#4B87F8] shadow-lg'
                                                        : 'bg-white border-dashed border-[#4B87F8]/20 text-[#4B87F8] hover:border-[#FFD700]'}
                                            `}
                                        >
                                            <div className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 
                                              ${isQuizPassed(chapter.chapterId) ? 'bg-green-500 border-green-500 text-white' : 'border-current'}
                                            `}>
                                                <Trophy size={12} />
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] italic">
                                                {isQuizPassed(chapter.chapterId) ? 'Quiz Passed' : 'Chapter Quiz'}
                                            </span>
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </motion.aside>

            {/* 🚢 MAIN STAGE */}
            <div className="flex-1 flex flex-col relative h-full overflow-hidden">

                {/* Global Command Bar */}
                <header className="h-24 flex justify-between items-center px-8 border-b-4 border-[#4B87F8]/5 bg-white shrink-0 z-40">
                    <div className="flex items-center gap-6">
                        {!isSidebarOpen && (
                            <button
                                onClick={toggleSidebar}
                                className="p-3 bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/5 rounded-xl hover:bg-[#4B87F8] hover:text-white transition-all text-[#4B87F8]"
                            >
                                <Menu size={20} />
                            </button>
                        )}
                        <div className="flex flex-col">
                            <span className="text-[8px] font-black text-[#4B87F8]/40 uppercase tracking-[0.5em] leading-none mb-1.5 italic">Now Playing</span>
                            <h1 className="text-sm lg:text-xl font-black italic uppercase tracking-tighter text-[#4B87F8] truncate max-w-[200px] sm:max-w-[400px] lg:max-w-[600px]">
                                {showQuiz ? "Chapter Quiz" : playerData.lectureTitle}
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex flex-col items-end px-6 border-r-2 border-[#4B87F8]/5">
                            <span className="text-[9px] font-black text-[#4B87F8]/30 uppercase tracking-widest">Global Progress</span>
                            <span className="text-xl font-black italic text-[#4B87F8] leading-none">
                                {courseData && calculateNoOfLectures(courseData) > 0 ? Math.round(((progressData?.lectureCompleted?.length || 0) / calculateNoOfLectures(courseData)) * 100) : 0}%
                            </span>
                        </div>
                        <div className="w-12 h-12 rounded-2xl border-2 border-[#4B87F8]/10 overflow-hidden shadow-sm">
                            <img src={userData.imageUrl || assets.profile_icon} className="w-full h-full object-cover grayscale" />
                        </div>
                    </div>
                </header>

                {/* Focus Environment */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto custom-scrollbar bg-white">
                    <main className="p-6 md:p-12 lg:p-16 max-w-7xl mx-auto w-full space-y-16">

                        <AnimatePresence mode="wait">
                            {showQuiz ? (
                                <motion.div
                                    key="quiz"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.05 }}
                                    className="w-full"
                                >
                                    <QuizPanel
                                        courseId={courseId}
                                        chapterId={showQuiz}
                                        onClose={() => setShowQuiz(null)}
                                        onPass={async () => {
                                            toast.success("Lesson Completed!");
                                            await fetchUserEnrolledCourses();
                                            await getCourseProgress();
                                            const token = await getToken();
                                            const { data } = await axios.get(`${backendUrl}/api/user/profile`, {
                                                headers: { Authorization: `Bearer ${token}` },
                                            });
                                            if (data.success && data.user) {
                                                setUserData(data.user);
                                            }
                                        }}
                                    />
                                </motion.div>
                            ) : (
                                <motion.section
                                    key="player-content"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-16"
                                >
                                    {/* 📺 CINEMATIC VIDEO PLATFORM */}
                                    <div className="relative group">
                                        {/* Glowing Backdrop */}
                                        <div className="absolute inset-[-40px] bg-[#4B87F8]/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10"></div>

                                        <div className="relative aspect-video w-full rounded-[3.5rem] overflow-hidden border-[8px] border-[#4B87F8] shadow-[16px_16px_0_0_#4B87F8] hover:shadow-[20px_20px_0_0_#FFD700] transition-all duration-700 bg-[#4B87F8]/5">
                                            <YouTube
                                                className="w-full h-full"
                                                iframeClassName="w-full h-full"
                                                videoId={playerData.lectureUrl.split("/").pop()}
                                                opts={{
                                                    playerVars: {
                                                        rel: 0,
                                                        modestbranding: 1,
                                                        autoplay: 0,
                                                        color: 'white'
                                                    }
                                                }}
                                            />
                                        </div>

                                        {/* Video Stats Floating Overlays */}
                                        <div className="absolute top-8 left-8 flex gap-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
                                            <div className="px-4 py-2 bg-[#4B87F8] text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-xl italic border border-white/20">
                                                Streaming Video
                                            </div>
                                            <div className="px-4 py-2 bg-white/90 backdrop-blur-md text-[#4B87F8] text-[10px] font-black uppercase tracking-widest rounded-lg shadow-xl italic border border-[#4B87F8]/10">
                                                Sync: 99.9%
                                            </div>
                                        </div>
                                    </div>

                                    {/* 🕹️ INTELLIGENT CONTROLS */}
                                    <div className="flex flex-col xl:flex-row gap-8 items-stretch">
                                        <div className="flex-1 bg-[#B0E0E6]/5 border-[4px] border-[#4B87F8]/5 p-12 rounded-[3.5rem] space-y-8 flex flex-col justify-center">
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-1 bg-[#4B87F8]"></div>
                                                    <span className="text-[10px] font-black text-[#4B87F8] uppercase tracking-[0.4em] italic">Lesson Overview</span>
                                                </div>
                                                <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-[#1D1616] leading-[0.85]">
                                                    {playerData.lectureTitle}
                                                </h2>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-8 border-t-2 border-[#4B87F8]/5 pt-8">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-white border-2 border-[#4B87F8]/10 flex items-center justify-center text-[#4B87F8] shadow-sm">
                                                        <Clock size={16} />
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-[9px] font-black text-[#4B87F8]/30 uppercase tracking-widest">Duration</span>
                                                        <span className="text-xs font-black uppercase text-[#1D1616] italic">{humanizeDuration(playerData.lectureDuration * 60 * 1000, { units: ["m"], round: true })}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-white border-2 border-[#4B87F8]/10 flex items-center justify-center text-[#4B87F8] shadow-sm">
                                                        <Layers size={16} />
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-[9px] font-black text-[#4B87F8]/30 uppercase tracking-widest">Sequence</span>
                                                        <span className="text-xs font-black uppercase text-[#1D1616] italic">Lesson {playerData.chapter}.{playerData.lecture}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-white border-2 border-[#4B87F8]/10 flex items-center justify-center text-green-500 shadow-sm">
                                                        <CheckCircle size={16} />
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-[9px] font-black text-[#4B87F8]/30 uppercase tracking-widest">Status</span>
                                                        <span className="text-xs font-black uppercase text-green-600 italic">
                                                            {progressData?.lectureCompleted?.some(lec => lec.lectureId === playerData.lectureId) ? 'Verified' : 'In Progress'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="xl:w-[350px] space-y-6 flex flex-col">
                                            <button
                                                onClick={() => markLectureAsCompleted(playerData.lectureId)}
                                                disabled={progressData?.lectureCompleted?.some(lec => lec.lectureId === playerData.lectureId)}
                                                className={`flex-1 flex flex-col items-center justify-center gap-2 p-5 rounded-[2.5rem] transition-all duration-500 active:scale-95 shadow-xl border-4
                                                  ${progressData?.lectureCompleted?.some(lec => lec.lectureId === playerData.lectureId)
                                                        ? 'bg-green-500 border-white text-white cursor-default shadow-green-200'
                                                        : 'bg-[#4B87F8] text-white border-white hover:bg-[#FFD700] hover:text-[#4B87F8] shadow-[#4B87F8]/20 hover:shadow-[#FFD700]/20'}
                                                `}
                                            >
                                                {progressData?.lectureCompleted?.some(lec => lec.lectureId === playerData.lectureId)
                                                    ? <><CheckCircle size={32} strokeWidth={3} /> <span className="text-[10px] font-black uppercase tracking-[0.2em] italic">Progress Saved</span></>
                                                    : <><Terminal size={32} strokeWidth={3} /> <span className="text-[10px] font-black uppercase tracking-[0.2em] italic">Mark Complete</span></>
                                                }
                                            </button>

                                            <div
                                                onClick={handleNextLesson}
                                                className="p-6 bg-[#1D1616] rounded-[2.5rem] border-4 border-white shadow-xl flex items-center justify-between group/next cursor-pointer overflow-hidden relative"
                                            >
                                                <div className="absolute inset-0 bg-[#4B87F8] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 pointer-events-none"></div>
                                                <div className="relative z-10">
                                                    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-1">Coming Up</span>
                                                    <span className="text-xs font-black text-white uppercase italic tracking-tighter truncate max-w-[150px] inline-block">
                                                        {getNextLessonTitle()}
                                                    </span>
                                                </div>
                                                <div className="relative z-10 w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#4B87F8] transition-all">
                                                    <ChevronRight size={24} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* 💬 INTERACTIVE DISCUSSION HUB */}
                                    <section className="space-y-10 pt-10 border-t-8 border-[#B0E0E6]/20">
                                        <div className="flex items-center gap-6">
                                            <div className="w-14 h-14 rounded-2xl bg-[#4B87F8] text-white flex items-center justify-center shadow-lg shadow-[#4B87F8]/20">
                                                <Zap size={28} />
                                            </div>
                                            <div className="flex flex-col">
                                                <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter text-[#4B87F8]">Course Discussion</h3>
                                                <p className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.4em] italic">Ask questions and chat</p>
                                            </div>
                                        </div>
                                        <div className="bg-white border-[6px] border-[#4B87F8] p-8 md:p-12 rounded-[4rem] shadow-[24px_24px_0_0_#B0E0E6] relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                                                <Activity size={200} />
                                            </div>
                                            <div className="relative z-10">
                                                <Discussion courseId={courseId} lectureId={playerData.lectureId} />
                                            </div>
                                        </div>
                                    </section>
                                </motion.section>
                            )}
                        </AnimatePresence>
                    </main>
                </div>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(75, 135, 248, 0.1); border-radius: 99px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(75, 135, 248, 0.3); }
                
                @keyframes scan {
                  from { transform: translateY(-100%); }
                  to { transform: translateY(100%); }
                }
                .animate-scan {
                  animation: scan 3s linear infinite;
                }
            `}</style>
        </div>
    );
};

export default LessonPlayer;
