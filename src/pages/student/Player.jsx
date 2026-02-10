import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";
import { useParams, useNavigate } from "react-router-dom";
import humanizeDuration from "humanize-duration";
import axios from "axios";
import { toast } from "../../context/ToastContext";
import Footer from "../../components/student/Footer";
import Loading from "../../components/student/Loading";
import jsPDF from "jspdf";
import QuizPanel from "../../components/student/QuizPanel";
import {
  CheckCircle,
  ChevronRight,
  Play,
  Lock,
  Trophy,
  Download,
  Star,
  Activity,
  Terminal,
  Zap,
  Clock,
  ShieldCheck,
  Award,
  Database,
  Layers,
  Layout
} from "lucide-react";
import Confetti from "react-confetti";
import Rating from "../../components/student/Rating";
import { motion, AnimatePresence } from "framer-motion";

const Player = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const {
    enrolledCourses,
    backendUrl,
    getToken,
    userData,
    fetchUserEnrolledCourses,
    generateCertificateForCourse,
    certificates,
    loadingUser,
    setUserData,
    calculateCourseDuration,
    calculateRating,
    calculateNoOfLectures,
  } = useContext(AppContext);

  const [courseData, setCourseData] = useState(null);
  const [progressData, setProgressData] = useState(null);
  const [openSections, setOpenSections] = useState({});
  const [showQuiz, setShowQuiz] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [initialRating, setInitialRating] = useState(0);
  const [hasRated, setHasRated] = useState(false);
  const [certificateReady, setCertificateReady] = useState(false);
  const [isGeneratingCert, setIsGeneratingCert] = useState(false);

  const fetchFullCourseData = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/course/' + courseId);
      if (data.success) {
        setCourseData(data.courseData);
        // Also handle ratings from the full course data
        const userRating = data.courseData.courseRatings.find(
          (item) => item.userId === userData?._id
        );
        if (userRating) {
          setInitialRating(userRating.rating);
          setHasRated(true);
        }
      }
    } catch (error) {
      console.error("Error fetching full course data:", error);
    }
  };

  const getCourseData = () => {
    enrolledCourses.forEach((course) => {
      if (course._id === courseId) {
        setCourseData(course);
        const userRating = course.courseRatings.find(
          (item) => item.userId === userData?._id
        );
        if (userRating) {
          setInitialRating(userRating.rating);
          setHasRated(true);
        }

        // If educator name is missing (it's just an ID), fetch full data
        if (typeof course.educator === 'string' || !course.educator?.name) {
          fetchFullCourseData();
        }
      }
    });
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
    if (userData && enrolledCourses.length > 0) getCourseData();
  }, [enrolledCourses, userData]);

  useEffect(() => {
    if (userData) getCourseProgress();
  }, [userData, courseId]);

  useEffect(() => {
    if (
      progressData &&
      courseData &&
      userData &&
      progressData.lectureCompleted.length ===
      courseData.courseContent.reduce((t, ch) => t + ch.chapterContent.length, 0)
    ) {
      const certExists = certificates.some((c) => c.courseId._id === courseData._id);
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

  const handleRate = async (rating) => {
    try {
      const token = await getToken();
      const { data } = await axios.post(
        backendUrl + "/api/user/add-rating",
        { courseId, rating },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (data.success) {
        toast.success("Rating synchronized!");
        setHasRated(true);
        fetchUserEnrolledCourses();
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const downloadCertificatePDF = (course, user, certificate) => {
    const userName = user?.name || "Student";
    const courseName = course?.courseTitle || "Unnamed Course";
    const rawDate = new Date(certificate?.issueDate || Date.now());
    const issueDate = `${rawDate.getDate()}-${rawDate.getMonth() + 1}-${rawDate.getFullYear()}`;
    const verifyLink = `${window.location.origin}/verify/${certificate?.certificateId}`;
    const doc = new jsPDF("landscape", "pt", "a4");
    doc.addImage(assets.certificateTemplate, "PNG", 0, 0, 842, 595);
    doc.setFont("helvetica", "bold"); doc.setFontSize(28);
    doc.text(userName, 478, 265, { align: "center" });
    doc.setFontSize(22); doc.text(courseName, 475, 355, { align: "center" });
    doc.setFont("helvetica", "italic"); doc.setFontSize(14);
    doc.text(issueDate, 270, 47, { align: "center" });
    doc.setFont("helvetica", "normal"); doc.setFontSize(12);
    doc.text(`Verify here: ${verifyLink}`, 475, 425, { align: "center" });
    doc.save(`${userName}_${courseName}_certificate.pdf`);
  };

  const toggleSection = (index) =>
    setOpenSections((prev) => ({ ...prev, [index]: !prev[index] }));

  const isCourseCompleted =
    progressData &&
    progressData.lectureCompleted.length ===
    courseData?.courseContent?.reduce((total, chapter) => total + chapter.chapterContent.length, 0);

  if (!userData || !courseData) return <Loading />;

  return (
    <div className="min-h-screen bg-[#B0E0E6]/20 text-[#4B87F8] font-sans relative selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">

      {/* 🎉 Celebration */}
      {showConfetti && (
        <div className="fixed inset-0 z-[9999] pointer-events-none">
          <Confetti width={window.innerWidth} height={window.innerHeight} numberOfPieces={350} gravity={0.15} recycle={false} colors={['#4B87F8', '#FFD700', '#B0E0E6']} />
        </div>
      )}

      {/* 🚀 COURSE HUB HEADER */}
      <header className="py-20 px-8 lg:px-20 bg-white border-b-4 border-[#4B87F8]/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-[#FFD700]"></div>
        <div className="max-w-7xl mx-auto space-y-12 relative z-10">

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="px-4 py-1.5 bg-[#4B87F8] text-white text-[10px] font-black uppercase tracking-[0.4em] italic rounded-lg">Course Overview</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black italic uppercase tracking-tighter text-[#4B87F8] leading-[0.9]">
              {courseData.courseTitle}
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <HubStat icon={<Clock />} label="Duration" value={calculateCourseDuration(courseData)} />
            <HubStat icon={<Database />} label="Lessons" value={`${calculateNoOfLectures(courseData)} Units`} />
            <HubStat icon={<Star />} label="Rating" value={`${calculateRating(courseData)}.0 Verified`} />
            <HubStat icon={<Trophy />} label="Access" value="Premium Course" />
          </div>
        </div>
      </header>

      {/* 🌌 DISCOVERY & BRIEFING SECTION */}
      <main className="max-w-7xl mx-auto px-8 lg:px-20 py-20 space-y-32">

        {/* 🖼️ THUMBNAIL & BRIEFING */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="absolute inset-[-6px] bg-[#4B87F8]/5 rounded-[3.5rem] -rotate-1 group-hover:rotate-0 transition-transform duration-700"></div>
            <div className="relative rounded-[3rem] overflow-hidden border-[6px] border-[#4B87F8] shadow-[12px_12px_0_0_#4B87F8] group-hover:shadow-[16px_16px_0_0_#FFD700] transition-all duration-700 bg-[#4B87F8]/5 aspect-video">
              <img src={courseData.courseThumbnail} alt={courseData.courseTitle} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000 opacity-90 group-hover:opacity-100" />
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-[#4B87F8]">
                <Layout size={20} />
                <h3 className="text-2xl font-black italic uppercase tracking-tighter">Course Introduction</h3>
              </div>
              <p className="text-lg md:text-xl font-bold text-[#4B87F8]/60 italic leading-relaxed uppercase tracking-tight">
                This program is structured into {courseData.courseContent.length} simple steps designed for practical skills. Access your lessons through the roadmap below.
              </p>
            </div>

            <div className="flex items-center gap-8 border-t-2 border-[#4B87F8]/5 pt-8">
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">Educator</span>
                <button
                  onClick={() => {
                    const educatorId = courseData.educator?._id || (typeof courseData.educator === 'string' ? courseData.educator : null);
                    if (educatorId) {
                      navigate(`/educator/${educatorId}`);
                      window.scrollTo(0, 0);
                    }
                  }}
                  className="text-sm font-black italic uppercase text-[#4B87F8] hover:text-[#FFD700] transition-colors text-left decoration-[#FFD700] underline-offset-4 hover:underline decoration-2"
                >
                  {typeof courseData.educator === 'string' ? "Hecademy Specialist" : (courseData.educator?.name || "Hecademy Specialist")}
                </button>
              </div>
              <div className="w-[2px] h-8 bg-[#4B87F8]/10"></div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">Status</span>
                <span className="text-sm font-black italic uppercase text-green-500">Active</span>
              </div>
            </div>
          </div>
        </section>

        {/* 🗺️ COURSE ROADMAP */}
        <section className="space-y-12">
          <div className="flex items-center justify-between border-b-4 border-[#4B87F8]/5 pb-10">
            <div className="flex items-center gap-6">
              <div className="w-3 h-12 bg-[#FFD700] rounded-full"></div>
              <h2 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter">Program Structure</h2>
            </div>
          </div>

          <div className="space-y-6">
            {courseData.courseContent.map((chapter, index) => (
              <div key={index} className="group bg-white border-4 border-[#4B87F8]/5 rounded-[3rem] hover:border-[#4B87F8]/20 transition-all overflow-hidden shadow-sm">
                <button
                  onClick={() => toggleSection(index)}
                  className="w-full flex flex-col md:flex-row justify-between items-center p-10 lg:p-14 text-left relative gap-8"
                >
                  <div className="absolute top-0 left-0 w-2.5 h-full bg-[#B0E0E6]/20 group-hover:bg-[#FFD700] transition-colors"></div>
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-4">
                      <span className="px-3 py-1 bg-[#4B87F8] text-white text-[9px] font-black uppercase tracking-widest rounded-lg italic">Phase {String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h4 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter text-[#4B87F8] leading-tight group-hover:translate-x-2 transition-transform duration-500">
                      {chapter.chapterTitle}
                    </h4>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="flex flex-col items-end">
                      <span className="text-[9px] font-black text-[#4B87F8]/30 uppercase tracking-widest leading-none mb-1">Lessons</span>
                      <span className="text-2xl font-black italic text-[#4B87F8] leading-none">{chapter.chapterContent.length}</span>
                    </div>
                    <div className={`w-14 h-14 rounded-2xl border-2 border-[#4B87F8]/10 flex items-center justify-center transition-all duration-500 ${openSections[index] ? 'bg-[#4B87F8] text-white border-transparent rotate-90' : 'bg-[#B0E0E6]/5 text-[#4B87F8]'}`}>
                      <ChevronRight size={24} />
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {openSections[index] && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-10 lg:px-14 pb-14 overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/5 rounded-[2.5rem] p-8">
                        {chapter.chapterContent.map((lecture, i) => {
                          const isCompleted = progressData?.lectureCompleted?.some(lec => lec.lectureId === lecture.lectureId);
                          return (
                            <div
                              key={i}
                              onClick={() => navigate(`/lesson/${courseId}/${lecture.lectureId}`)}
                              className="flex justify-between items-center p-6 bg-white border-2 border-transparent hover:border-[#4B87F8]/30 rounded-2xl cursor-pointer group/node shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 active:scale-95"
                            >
                              <div className="flex items-center gap-5">
                                <div className="w-10 h-10 rounded-xl bg-[#4B87F8]/5 border border-[#4B87F8]/10 flex items-center justify-center group-hover/node:bg-[#4B87F8] group-hover/node:border-transparent transition-all">
                                  {isCompleted ? <CheckCircle size={16} className="text-green-500" /> : <Play size={16} className="text-[#4B87F8] group-hover/node:text-white" />}
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-[9px] font-black text-[#4B87F8]/30 uppercase tracking-widest leading-none mb-1">Module {i + 1}</span>
                                  <span className="text-xs font-black uppercase tracking-widest text-[#4B87F8]">
                                    {lecture.lectureTitle}
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-[10px] font-black italic text-[#4B87F8]/20">{humanizeDuration(lecture.lectureDuration * 60 * 1000, { units: ["m"], round: true })}</span>
                                <ChevronRight size={14} className="text-[#4B87F8]/20 group-hover/node:text-[#4B87F8]" />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* 🏆 EVALUATION & CERTIFICATION */}
        <section className="pt-20 border-t-8 border-[#4B87F8]/5 space-y-20">
          <div className="flex flex-col lg:flex-row gap-20">
            {/* Rating Section */}
            <div className="flex-1 space-y-12">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-[#B0E0E6]/20 border-2 border-[#4B87F8]/10 flex items-center justify-center">
                  <Star size={24} className="text-[#FFD700]" />
                </div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter">Give your Rating</h3>
              </div>

              <div className="bg-white border-[4px] border-[#4B87F8] p-12 rounded-[3rem] shadow-[16px_16px_0_0_#4B87F8]">
                {hasRated ? (
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/40">Rating Saved</p>
                    <div className="flex items-center gap-2">
                      {Array(5).fill(0).map((_, i) => (
                        <Star key={i} size={32} className={i < initialRating ? 'text-[#FFD700] fill-current' : 'text-[#4B87F8]/10'} />
                      ))}
                    </div>
                    <p className="text-sm font-bold text-[#4B87F8]/60 italic uppercase pt-4">Your feedback has been saved.</p>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <p className="text-sm font-bold text-[#4B87F8]/60 italic uppercase">Rate your experience to help us improve future lessons.</p>
                    <Rating initialRating={0} onRate={handleRate} />
                  </div>
                )}
              </div>
            </div>

            {/* Certificate Section */}
            <div className="flex-1 space-y-12">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-[#B0E0E6]/20 border-2 border-[#4B87F8]/10 flex items-center justify-center">
                  <Award size={24} className="text-[#4B87F8]" />
                </div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter">Course Certificate</h3>
              </div>

              <div className="bg-[#4B87F8] p-12 rounded-[3rem] text-white shadow-[16px_16px_0_0_#FFD700] relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-1000">
                  <Trophy size={160} />
                </div>

                <div className="relative z-10 space-y-10">
                  {courseId && userData && certificates.find(c => c.courseId._id === courseId) ? (
                    <>
                      <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-[0.5em] opacity-60 italic">Certificate Status: Ready</p>
                        <h4 className="text-3xl font-black italic uppercase tracking-tighter">Certificate of Completion</h4>
                      </div>
                      <button
                        onClick={() => downloadCertificatePDF(courseData, userData, certificates.find(c => c.courseId._id === courseId))}
                        className="flex items-center gap-4 px-10 py-5 bg-white text-[#4B87F8] rounded-2xl font-black uppercase tracking-widest text-[11px] italic hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all active:scale-95"
                      >
                        <Download size={18} /> Download Certificate
                      </button>
                    </>
                  ) : isCourseCompleted ? (
                    <div className="space-y-6">
                      <Terminal size={40} className="animate-pulse" />
                      <p className="font-bold italic uppercase opacity-80 leading-relaxed">
                        Processing... Please ensure you have rated the course to finalize your certificate.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-6 opacity-40">
                      <Lock size={40} />
                      <p className="font-bold italic uppercase leading-relaxed">
                        Complete all lessons to unlock your certificate and completion award.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        @keyframes scan { from { transform: translateY(-100%); } to { transform: translateY(200%); } }
        .animate-scan { animation: scan 6s linear infinite; }
      `}</style>
    </div>
  );
};

const HubStat = ({ icon, label, value }) => (
  <div className="p-8 bg-white border-4 border-[#4B87F8]/5 rounded-3xl group hover:border-[#4B87F8]/20 transition-all shadow-sm">
    <div className="flex items-center gap-4 mb-4 text-[#4B87F8]/30 group-hover:text-[#4B87F8] transition-all">
      {icon && React.cloneElement(icon, { size: 24 })}
      <span className="text-[10px] font-black uppercase tracking-[0.3em] font-sans">{label}</span>
    </div>
    <p className="text-xl md:text-2xl font-black italic text-[#4B87F8] uppercase tracking-tighter">{value}</p>
  </div>
);

export default Player;
