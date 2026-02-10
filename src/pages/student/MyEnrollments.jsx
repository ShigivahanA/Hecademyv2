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
  Play,
  ArrowUpRight,
  Settings,
  Clock,
  Award,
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

  // PDF certificate download - Improved reliability
  const downloadCertificatePDF = async (course, user, certificate) => {
    try {
      if (!assets.certificateTemplate) {
        toast.error("Certificate template missing.");
        return;
      }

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

      doc.save(`${userName}_${courseName.replace(/\s+/g, '_')}_certificate.pdf`);
      toast.success("Certificate downloaded successfully!");
    } catch (error) {
      console.error("PDF Generation Error:", error);
      toast.error("Failed to generate certificate PDF.");
    }
  };

  if (loading) return <Loading />;

  const ongoingCourses = enrolledCourses.filter((course, i) => {
    return progressArray[i] && progressArray[i].lectureCompleted < progressArray[i].totalLectures;
  });

  const completedCourses = enrolledCourses.filter((course, i) => {
    return progressArray[i] && progressArray[i].lectureCompleted === progressArray[i].totalLectures;
  });

  return (
    <div className="min-h-screen bg-white selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">

      {/* Hero Section */}
      <div className="bg-[#B0E0E6]/20 pt-24 md:pt-32 pb-24 md:pb-40 px-6 md:px-10 lg:px-20 relative overflow-hidden border-b-4 border-[#4B87F8]/5">
        <div className="absolute top-0 right-0 w-full md:w-[50%] h-full bg-gradient-to-l from-[#4B87F8]/10 to-transparent"></div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 relative z-10">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-1 bg-[#4B87F8]"></div>
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.5em] text-[#4B87F8] italic">My Learning Hub</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black italic tracking-tighter text-[#4B87F8] uppercase leading-[0.85]">
              MY <span className="text-[#FFD700]">COURSES</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-6 w-full lg:w-auto">
            <div className="bg-white p-6 md:p-8 rounded-[2rem] border-2 border-[#4B87F8]/10 flex items-center gap-6 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-[#B0E0E6]/20 flex items-center justify-center text-[#4B87F8]">
                <Activity size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest leading-none mb-2">Courses in Progress</p>
                <p className="text-3xl md:text-4xl font-black text-[#4B87F8] italic leading-none">{ongoingCourses.length}</p>
              </div>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-[2rem] border-2 border-[#4B87F8]/10 flex items-center gap-6 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-600">
                <ShieldCheck size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest leading-none mb-2">Finished Courses</p>
                <p className="text-3xl md:text-4xl font-black text-[#4B87F8] italic leading-none">{completedCourses.length}</p>
              </div>
            </div>
            {!isEducator && (
              <button
                onClick={() => setShowModal(true)}
                className="col-span-full sm:col-span-auto bg-[#4B87F8] text-white px-8 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all shadow-[8px_8px_0_0_#B0E0E6] flex items-center justify-center gap-4 group"
              >
                <Settings size={18} className="group-hover:rotate-180 transition-transform duration-700" />
                <span>Preferences</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 -mt-10 md:-mt-14 relative z-20 pb-24">

        {/* Tab Controls */}
        <div className="bg-white p-3 md:p-5 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl shadow-[#4B87F8]/5 border-2 border-[#4B87F8]/5 flex flex-col sm:flex-row gap-3 w-full md:w-fit mb-16">
          <button
            onClick={() => setActiveTab("ongoing")}
            className={`flex items-center justify-center gap-4 px-8 md:px-14 py-4 md:py-6 rounded-[2rem] font-black uppercase text-[10px] md:text-xs tracking-[0.2em] transition-all duration-300 ${activeTab === "ongoing"
              ? "bg-[#4B87F8] text-white shadow-xl"
              : "text-[#4B87F8]/40 hover:text-[#4B87F8] hover:bg-[#B0E0E6]/10"
              }`}
          >
            <Activity size={18} />
            In Progress
          </button>
          <button
            onClick={() => setActiveTab("completed")}
            className={`flex items-center justify-center gap-4 px-8 md:px-14 py-4 md:py-6 rounded-[2rem] font-black uppercase text-[10px] md:text-xs tracking-[0.2em] transition-all duration-300 ${activeTab === "completed"
              ? "bg-[#4B87F8] text-white shadow-xl"
              : "text-[#4B87F8]/40 hover:text-[#4B87F8] hover:bg-[#B0E0E6]/10"
              }`}
          >
            <Database size={18} />
            Finished
          </button>
        </div>

        {/* Content Section */}
        {activeTab === "ongoing" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {ongoingCourses.map((course) => {
              const i = enrolledCourses.indexOf(course);
              const lecturesDone = progressArray[i]?.lectureCompleted || 0;
              const totalLectures = progressArray[i]?.totalLectures || 0;
              const progress = totalLectures > 0 ? (lecturesDone / totalLectures) * 100 : 0;

              return (
                <div key={course._id} className="bg-white rounded-[2rem] overflow-hidden border-[4px] border-[#4B87F8] shadow-[10px_10px_0_0_#4B87F8] hover:shadow-[12px_12px_0_0_#FFD700] transition-all duration-500 group relative">
                  <div className="relative h-48 md:h-56 overflow-hidden border-b-[3px] border-[#4B87F8]/10">
                    <img src={course.courseThumbnail} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" alt={course.courseTitle} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#4B87F8]/90 via-[#4B87F8]/20 to-transparent"></div>
                    <div className="absolute bottom-4 left-5 right-5 flex justify-between items-end">
                      <div className="flex flex-col gap-1.5">
                        <span className="w-fit px-3 py-1 bg-[#FFD700] text-[#4B87F8] text-[9px] font-black uppercase tracking-widest rounded shadow-lg italic">Active</span>
                        <div className="flex items-center gap-2 text-white/60">
                          <Clock size={10} />
                          <span className="text-[8px] font-bold uppercase tracking-widest">{calculateCourseDuration(course)}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end text-white">
                        <span className="text-2xl md:text-3xl font-black italic leading-none">{Math.round(progress)}%</span>
                        <span className="text-[9px] font-black uppercase tracking-widest text-white/50">Progress</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 space-y-5 relative z-10">
                    <div className="space-y-2">
                      <h3 className="text-lg md:text-xl font-black italic text-[#4B87F8] uppercase tracking-tighter leading-tight line-clamp-2 min-h-[3rem] group-hover:text-[#FFD700] transition-colors">{course.courseTitle}</h3>
                      <div className="flex items-center gap-2 text-[9px] font-black text-[#4B87F8]/40 uppercase tracking-widest italic">
                        ID: {course._id.slice(-6).toUpperCase()}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="h-2.5 w-full bg-[#B0E0E6]/10 rounded-full border-[2px] border-[#4B87F8]/10 overflow-hidden p-[2px]">
                        <div className="h-full bg-gradient-to-r from-[#4B87F8] to-[#B0E0E6] transition-all duration-1000 rounded-full relative" style={{ width: `${progress}%` }}>
                          <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center text-[9px] font-black text-[#4B87F8]/40 uppercase tracking-widest">
                        <div className="flex items-center gap-2">
                          <Database size={12} className="text-[#FFD700]" />
                          <span>Units: {lecturesDone}/{totalLectures}</span>
                        </div>
                        <span className="italic">Ready</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        navigate("/player/" + course._id);
                        window.scrollTo(0, 0);
                      }}
                    >
                      Continue <ArrowUpRight size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
            {ongoingCourses.length === 0 && (
              <div className="col-span-full py-32 md:py-48 flex flex-col items-center gap-10">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-dashed border-[#B0E0E6] flex items-center justify-center text-[#B0E0E6]">
                  <Layers size={48} md:size={64} strokeWidth={1} />
                </div>
                <div className="text-center space-y-4">
                  <p className="text-2xl md:text-4xl font-black text-[#4B87F8] uppercase tracking-tighter italic">No Courses Yet</p>
                  <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-[#4B87F8]/30">No active course nodes found in your cloud.</p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {completedCourses.map((course) => {
              const cert = certificates?.find((c) => (c.courseId?._id || c.courseId) === course._id);
              return (
                <div key={course._id} className="bg-white rounded-[2rem] overflow-hidden border-[4px] border-[#4B87F8] shadow-[10px_10px_0_0_#4B87F8] hover:shadow-[12px_12px_0_0_#FFD700] transition-all duration-500 group relative">
                  <div className="relative h-48 md:h-56 overflow-hidden border-b-[3px] border-[#4B87F8]/10">
                    <img src={course.courseThumbnail} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" alt={course.courseTitle} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#4B87F8]/90 via-[#4B87F8]/20 to-transparent"></div>
                    <div className="absolute top-4 right-4 z-20">
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-[#FFD700] text-[#4B87F8] flex items-center justify-center shadow-2xl scale-0 group-hover:scale-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 border-[3px] border-white">
                        <ShieldCheck size={28} />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-5 z-20">
                      <span className="px-4 py-1.5 bg-green-500 text-white text-[9px] font-black uppercase tracking-widest rounded shadow-xl italic border border-white/20">Done</span>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 space-y-5 relative z-10">
                    <div className="space-y-2">
                      <h3 className="text-lg md:text-xl font-black italic text-[#4B87F8] uppercase tracking-tighter leading-tight line-clamp-2 min-h-[3rem]">{course.courseTitle}</h3>
                      <div className="flex items-center gap-2 text-[9px] font-black text-[#4B87F8]/40 uppercase tracking-widest italic">
                        <Award size={14} className="text-[#FFD700]" /> {cert ? `Date: ${new Date(cert.issueDate).toLocaleDateString()}` : 'Loading...'}
                      </div>
                    </div>

                    {cert ? (
                      <div className="flex gap-3">
                        <button
                          onClick={() => {
                            toast.info("Generating PDF...")
                            downloadCertificatePDF(course, userData, cert)
                          }}
                          className="flex-1 py-4 bg-[#4B87F8] text-white rounded-xl font-black uppercase tracking-widest text-[10px] italic hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all duration-300 flex items-center justify-center gap-3 shadow-[6px_6px_0_0_#B0E0E6] border-[2px] border-white/10"
                        >
                          <Download size={18} /> Download
                        </button>
                        <button
                          onClick={() => {
                            navigate("/player/" + course._id);
                            window.scrollTo(0, 0);
                          }}
                        >
                          <Play size={24} fill="currentColor" className="group-hover/btn:scale-110 transition-transform" />
                        </button>
                      </div>
                    ) : (
                      <div className="py-8 bg-[#B0E0E6]/5 border-[3px] border-dashed border-[#4B87F8]/10 rounded-xl flex flex-col items-center gap-3 animate-pulse">
                        <Terminal size={24} className="text-[#4B87F8]/20" />
                        <div className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest italic">Processing...</div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {completedCourses.length === 0 && (
              <div className="col-span-full py-32 md:py-48 flex flex-col items-center gap-10">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-dashed border-[#FFD700]/20 flex items-center justify-center text-[#FFD700]/30">
                  <Award size={48} md:size={64} strokeWidth={1} />
                </div>
                <div className="text-center space-y-4">
                  <p className="text-2xl md:text-4xl font-black text-[#4B87F8] uppercase tracking-tighter italic">No Certificates</p>
                  <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-[#4B87F8]/30">Complete a program to unlock your awards.</p>
                </div>
              </div>
            )}
          </div>
        )}

      </main>

      <Footer />
      {showModal && <PreferenceModal onClose={() => setShowModal(false)} />}

      <style>{`
        @keyframes reveal { from { opacity: 0; transform: translateY(30px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        main { animation: reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}</style>

    </div>
  );
};

export default MyEnrollments;
