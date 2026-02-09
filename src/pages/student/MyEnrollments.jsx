import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import Footer from "../../components/student/Footer";
import PreferenceModal from "../../components/student/PreferenceModal";
import { toast } from "../../context/ToastContext";
import Loading from "../../components/student/Loading";
import jsPDF from "jspdf";
import { assets } from "../../assets/assets";
import {
  Layers,
  CheckCircle,
  Play,
  ArrowUpRight,
  Settings,
  Clock,
  Award,
  Search,
  Filter,
  ChevronRight,
  Database,
  ShieldCheck,
  Download,
  Terminal,
  Activity
} from "lucide-react";

const MyEnrollments = () => {
  const {
    userData,
    enrolledCourses,
    fetchUserEnrolledCourses,
    navigate,
    backendUrl,
    getToken,
    calculateCourseDuration,
    calculateNoOfLectures,
    isEducator,
    certificates,
    fetchCertificates
  } = useContext(AppContext);

  const [progressArray, setProgressData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("ongoing");

  const getCourseProgress = async () => {
    if (!userData) return;
    try {
      const token = await getToken();
      if (!token) return;

      const tempProgressArray = await Promise.all(
        enrolledCourses.map(async (course) => {
          const { data } = await axios.post(
            `${backendUrl}/api/user/get-course-progress`,
            { courseId: course._id },
            { headers: { Authorization: `Bearer ${token}` } }
          );

          let totalLectures = calculateNoOfLectures(course);
          const lectureCompleted = data.progressData
            ? data.progressData.lectureCompleted.length
            : 0;

          const minutesWatched = data.progressData?.lectureCompleted
            ? data.progressData.lectureCompleted.reduce(
              (sum, lec) => sum + (lec.duration || 0),
              0
            )
            : 0;

          return { totalLectures, lectureCompleted, minutesWatched };
        })
      );

      setProgressData(tempProgressArray);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userData) {
      fetchUserEnrolledCourses();
      fetchCertificates();
    }
  }, [userData]);

  useEffect(() => {
    if (userData && enrolledCourses.length > 0) {
      getCourseProgress();
    } else if (userData) {
      setLoading(false);
    }
  }, [enrolledCourses, userData]);

  // PDF certificate download - Restored to working original version
  const downloadCertificatePDF = (course, user, certificate) => {
    const userName = user?.name || "Student";
    const courseName = course?.courseTitle || "Unnamed Course";
    const rawDate = new Date(certificate?.issueDate || Date.now());
    const issueDate = `${rawDate.getDate()}-${rawDate.getMonth() + 1}-${rawDate.getFullYear()}`;
    const verifyLink = `${window.location.origin}/verify/${certificate?.certificateId}`;

    const doc = new jsPDF("landscape", "pt", "a4");

    // Use the original template asset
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
    doc.text(`Verify: ${verifyLink}`, 475, 425, { align: "center" });

    doc.save(`${userName}_${courseName}_certificate.pdf`);
  };

  if (loading) return <Loading />;

  const ongoingCourses = enrolledCourses.filter((course, i) => {
    return progressArray[i] && progressArray[i].lectureCompleted < progressArray[i].totalLectures;
  });

  const completedCourses = enrolledCourses.filter((course, i) => {
    return progressArray[i] && progressArray[i].lectureCompleted === progressArray[i].totalLectures;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] selection:bg-[#D84040]/10 selection:text-[#D84040]">

      {/* 🚀 Tactical Header */}
      <div className="bg-[#1D1616] pt-20 md:pt-28 pb-20 md:pb-32 px-6 md:px-10 lg:px-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full md:w-[60%] h-full bg-gradient-to-l from-[#D84040]/10 to-transparent"></div>
        <div className="absolute bottom-[-100px] left-[-100px] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#D84040]/5 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 md:gap-16 relative z-10">
          <div className="space-y-4 md:space-y-6 w-full lg:w-auto">
            <div className="flex items-center gap-4">
              <div className="w-8 md:w-12 h-1 bg-[#D84040]"></div>
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.5em] text-[#D84040] italic leading-none">ARCHIVE_SYSTEM_V.01</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black italic tracking-tighter text-white uppercase leading-[0.9] sm:leading-[0.85]">
              Your Operational<br />
              <span className="text-[#D84040]">Sequence</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-4 w-full lg:w-auto">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] flex items-center gap-4 group transition-all duration-500">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#D84040]/20 flex items-center justify-center text-[#D84040]">
                <Activity size={20} md:size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Ongoing_Nodes</p>
                <p className="text-xl md:text-3xl font-black text-white italic">{ongoingCourses.length}</p>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] flex items-center gap-4 group transition-all duration-500">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-green-500/20 flex items-center justify-center text-green-500">
                <ShieldCheck size={20} md:size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Finalized_Nodes</p>
                <p className="text-xl md:text-3xl font-black text-white italic">{completedCourses.length}</p>
              </div>
            </div>
            {!isEducator && (
              <button
                onClick={() => setShowModal(true)}
                className="col-span-full sm:col-span-auto bg-white text-[#1D1616] px-5 py-4 md:px-6 md:py-6 rounded-xl md:rounded-[2rem] font-black text-[10px] md:text-xs uppercase tracking-widest hover:bg-[#D84040] hover:text-white transition-all shadow-xl shadow-black/20 flex items-center justify-center gap-3 group"
              >
                <Settings size={16} className="group-hover:rotate-180 transition-transform duration-700" />
                <span>Configure_Preferences</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 -mt-8 md:-mt-12 relative z-20 pb-20">

        {/* 🎚️ Operational Toggle */}
        <div className="bg-white p-2.5 md:p-4 rounded-[2rem] md:rounded-[3rem] shadow-2xl shadow-black/5 border border-gray-100 flex flex-col sm:flex-row gap-2 w-full md:w-fit mb-10 md:mb-16">
          <button
            onClick={() => setActiveTab("ongoing")}
            className={`flex items-center justify-center gap-3 px-6 md:px-12 py-3.5 md:py-5 rounded-xl md:rounded-[2rem] font-black uppercase text-[10px] md:text-xs tracking-widest transition-all duration-500 ${activeTab === "ongoing"
              ? "bg-[#1D1616] text-white shadow-xl shadow-black/10"
              : "text-gray-400 hover:text-gray-800 hover:bg-gray-50"
              }`}
          >
            <Activity size={16} className={activeTab === "ongoing" ? "text-[#D84040]" : "text-gray-300"} />
            Ongoing_Operations
          </button>
          <button
            onClick={() => setActiveTab("completed")}
            className={`flex items-center justify-center gap-3 px-6 md:px-12 py-3.5 md:py-5 rounded-xl md:rounded-[2rem] font-black uppercase text-[10px] md:text-xs tracking-widest transition-all duration-500 ${activeTab === "completed"
              ? "bg-[#1D1616] text-white shadow-xl shadow-black/10"
              : "text-gray-400 hover:text-gray-800 hover:bg-gray-50"
              }`}
          >
            <Database size={16} className={activeTab === "completed" ? "text-green-500" : "text-gray-300"} />
            Finalized_Archives
          </button>
        </div>

        {/* 📦 Course Nodes Mapping */}
        {activeTab === "ongoing" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {ongoingCourses.map((course) => {
              const i = enrolledCourses.indexOf(course);
              const lecturesDone = progressArray[i]?.lectureCompleted || 0;
              const totalLectures = progressArray[i]?.totalLectures || 0;
              const progress = totalLectures > 0 ? (lecturesDone / totalLectures) * 100 : 0;

              return (
                <div key={course._id} className="bg-white rounded-[2.5rem] md:rounded-[3rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl sm:hover:-translate-y-2 transition-all duration-500 group">
                  <div className="relative h-48 md:h-64 overflow-hidden">
                    <img src={course.courseThumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={course.courseTitle} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end">
                      <span className="px-2.5 py-1 bg-[#D84040] text-[10px] font-black uppercase tracking-[0.2em] rounded-md shadow-lg">OP_ACTIVE</span>
                      <div className="flex flex-col items-end text-white">
                        <span className="text-xl md:text-3xl font-black italic">{Math.round(progress)}%</span>
                        <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest leading-none">Synchronization</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-7 md:p-10 space-y-6 md:space-y-8">
                    <div className="space-y-2">
                      <h3 className="text-xl md:text-2xl font-black italic text-gray-800 uppercase tracking-tight leading-tight line-clamp-2 min-h-[3.5rem] md:min-h-[4.5rem] group-hover:text-[#D84040] transition-colors">{course.courseTitle}</h3>
                      <div className="flex items-center gap-3 text-xs font-bold text-gray-400 uppercase tracking-widest italic">
                        <Clock size={14} className="text-[#D84040]" /> {calculateCourseDuration(course)}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="h-1.5 w-full bg-gray-50 rounded-full border border-gray-100 overflow-hidden shadow-inner">
                        <div className="h-full bg-gradient-to-r from-[#1D1616] to-[#D84040] transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                      </div>
                      <div className="flex justify-between items-center text-[10px] md:text-xs font-black text-gray-500 uppercase tracking-[0.3em]">
                        <div className="flex items-center gap-2">
                          <Database size={12} className="text-gray-300" />
                          <span>NODES: {lecturesDone}/{totalLectures}</span>
                        </div>
                        <span className="opacity-50 text-[#D84040]">Active</span>
                      </div>
                    </div>

                    <button
                      onClick={() => navigate("/player/" + course._id)}
                      className="w-full py-4 md:py-6 bg-[#F8FAFC] border border-gray-100 text-gray-800 rounded-2xl md:rounded-[2rem] font-black uppercase tracking-widest text-[10px] md:text-xs hover:bg-[#1D1616] hover:text-white transition-all duration-500 flex items-center justify-center gap-4 group/btn shadow-sm hover:shadow-xl hover:shadow-black/10"
                    >
                      Resume_Sequence <ArrowUpRight size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
            {ongoingCourses.length === 0 && (
              <div className="col-span-full py-24 md:py-40 flex flex-col items-center gap-8 opacity-40 italic">
                <div className="w-20 h-20 md:w-32 md:h-32 rounded-full border-4 border-dashed border-gray-200 flex items-center justify-center text-gray-300">
                  <Layers size={40} md:size={64} strokeWidth={1} />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-2xl md:text-3xl font-black text-gray-800 uppercase tracking-tighter">No Active Nodes Detected</p>
                  <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.3em] text-gray-400">Initiate new sequence from the main archive.</p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {completedCourses.map((course) => {
              const cert = certificates?.find((c) => (c.courseId?._id || c.courseId) === course._id);
              return (
                <div key={course._id} className="bg-white rounded-[2.5rem] md:rounded-[3rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 group">
                  <div className="relative h-48 md:h-64 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000">
                    <img src={course.courseThumbnail} className="w-full h-full object-cover" alt={course.courseTitle} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1D1616]/80 to-transparent"></div>
                    <div className="absolute top-6 right-6">
                      <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-3xl bg-green-500 text-white flex items-center justify-center shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-500">
                        <ShieldCheck size={28} md:size={32} />
                      </div>
                    </div>
                    <div className="absolute bottom-6 left-6">
                      <span className="px-3 py-1.5 bg-green-500 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-md shadow-lg">OP_FINALIZED</span>
                    </div>
                  </div>

                  <div className="p-7 md:p-10 space-y-6 md:space-y-8">
                    <div className="space-y-2">
                      <h3 className="text-xl md:text-2xl font-black italic text-gray-800 uppercase tracking-tight leading-tight line-clamp-2 min-h-[3.5rem] md:min-h-[4.5rem]">{course.courseTitle}</h3>
                      <div className="flex items-center gap-3 text-xs font-bold text-gray-400 uppercase tracking-widest italic">
                        <Award size={14} className="text-amber-500" /> {cert ? `Finalized_on: ${new Date(cert.issueDate).toLocaleDateString()}` : 'Archiving...'}
                      </div>
                    </div>

                    {cert ? (
                      <div className="flex gap-4">
                        <button
                          onClick={() => downloadCertificatePDF(course, userData, cert)}
                          className="flex-1 py-4.5 md:py-6 bg-[#1D1616] text-white rounded-2xl md:rounded-[2rem] font-black uppercase tracking-widest text-[10px] md:text-xs hover:bg-green-600 transition-all duration-500 flex items-center justify-center gap-4 shadow-xl shadow-black/10"
                        >
                          <Download size={20} /> Retrieve
                        </button>
                        <button
                          onClick={() => navigate("/player/" + course._id)}
                          className="w-14 h-14 md:w-20 md:h-20 bg-gray-50 border border-gray-100 rounded-2xl md:rounded-[2rem] flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-800 transition-all duration-500 group/btn shadow-inner"
                        >
                          <Play size={24} fill="currentColor" className="group-hover/btn:scale-110 transition-transform" />
                        </button>
                      </div>
                    ) : (
                      <div className="py-6 bg-gray-50 border-2 border-dashed border-gray-200 rounded-[2rem] flex flex-col items-center gap-3 animate-pulse">
                        <Terminal size={24} className="text-gray-300" />
                        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Generating_Verification...</div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {completedCourses.length === 0 && (
              <div className="col-span-full py-24 md:py-40 flex flex-col items-center gap-8 opacity-40 italic">
                <div className="w-20 h-20 md:w-32 md:h-32 rounded-full border-4 border-dashed border-gray-200 flex items-center justify-center text-gray-300">
                  <Award size={40} md:size={64} strokeWidth={1} />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-2xl md:text-3xl font-black text-gray-800 uppercase tracking-tighter">No Finalized Archives</p>
                  <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.3em] text-gray-400">Complete an operational sequence to unlock archive receipts.</p>
                </div>
              </div>
            )}
          </div>
        )}

      </main>

      <Footer />
      {showModal && <PreferenceModal onClose={() => setShowModal(false)} />}

      <style>{`
        @keyframes fadeInScale { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }
        main > div { animation: fadeInScale 0.7s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>

    </div>
  );
};

export default MyEnrollments;

