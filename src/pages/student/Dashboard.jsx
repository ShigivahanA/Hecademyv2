import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import Footer from "../../components/student/Footer";
import { toast } from "../../context/ToastContext";
import axios from "axios";
import Loading from "../../components/student/Loading";
import CourseCard from "../../components/student/CourseCard";
import DashboardChart from "../../components/student/dashboard/DashboardChart";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";
import {
  LogOut,
  PlayCircle,
  BookOpen,
  CheckCircle,
  Award,
  TrendingUp,
  Clock,
  Flame,
  Target,
  ChevronRight,
  Layout,
  Compass,
  Trophy,
  ArrowUpRight,
  Zap,
  Calendar,
  Activity
} from "lucide-react";

const StudentDashboard = () => {
  const {
    navigate,
    userData,
    enrolledCourses,
    certificates,
    getToken,
    backendUrl,
    calculateCourseDuration,
    calculateNoOfLectures,
    allCourses,
    recommendations,
    fetchRecommendations,
  } = useContext(AppContext);

  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recommendedCourses, setRecommendedCourses] = useState([]);
  const [dailyStreakData, setDailyStreakData] = useState([]);
  const [streakCount, setStreakCount] = useState(0);

  // ✅ Fetch Progress Data
  const getProgress = async () => {
    try {
      const token = await getToken();
      if (!token) return;

      const temp = await Promise.all(
        enrolledCourses.map(async (course) => {
          const { data } = await axios.post(
            `${backendUrl}/api/user/get-course-progress`,
            { courseId: course._id },
            { headers: { Authorization: `Bearer ${token}` } }
          );

          const total = calculateNoOfLectures(course);
          const completed = data.progressData
            ? data.progressData.lectureCompleted.length
            : 0;

          const totalMinutesWatched = data.progressData?.lectureCompleted
            ? data.progressData.lectureCompleted.reduce(
              (sum, lec) => sum + (lec.duration || 0),
              0
            )
            : 0;
          return {
            courseId: course._id,
            courseTitle: course.courseTitle,
            category: course.category || "General",
            total,
            completed,
            duration: calculateCourseDuration(course),
            progressPercent:
              total > 0 ? Math.round((completed / total) * 100) : 0,
            lastUpdated: data.progressData?.updatedAt || course.updatedAt,
            minutesWatched: totalMinutesWatched,
          };
        })
      );

      setProgressData(temp);
      suggestCourses(temp);
      generateConsecutiveStreak(temp);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Recommend Courses Locally
  const suggestCourses = (progressList) => {
    if (!progressList.length || !allCourses.length) return;

    const topCategory = progressList
      .map((c) => c.category)
      .sort(
        (a, b) =>
          progressList.filter((x) => x.category === a).length -
          progressList.filter((x) => x.category === b).length
      )
      .pop();

    const recommended = allCourses
      .filter(
        (c) =>
          c.category === topCategory &&
          !enrolledCourses.some((ec) => ec._id === c._id)
      )
      .slice(0, 4);

    setRecommendedCourses(recommended);
  };

  // ✅ Generate Daily Streak
  const generateConsecutiveStreak = async (progressList) => {
    const getLocalDateKey = (dateInput) => {
      const d = new Date(dateInput);
      return d.toLocaleDateString("en-CA", {
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      });
    };

    try {
      const token = await getToken();
      if (!token) return;

      const allProgress = await Promise.all(
        enrolledCourses.map(async (course) => {
          const { data } = await axios.post(
            `${backendUrl}/api/user/get-course-progress`,
            { courseId: course._id },
            { headers: { Authorization: `Bearer ${token}` } }
          );
          return data.progressData;
        })
      );

      const dailyMap = {};
      allProgress.forEach((progress) => {
        if (!progress || !progress.lectureCompleted) return;
        progress.lectureCompleted.forEach((lec) => {
          if (!lec.completedAt || lec.duration == null) return;
          const day = getLocalDateKey(lec.completedAt);
          if (!dailyMap[day]) dailyMap[day] = 0;
          dailyMap[day] += lec.duration;
        });
      });

      const today = new Date();
      const last7Days = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const key = getLocalDateKey(d);
        const label = d.toLocaleDateString("en-US", { weekday: "short" });
        const minutes = dailyMap[key] || 0;
        const hours = minutes / 60;
        last7Days.push({
          day: label,
          date: key,
          Hours: Number(hours.toFixed(1)),
        });
      }

      setDailyStreakData(last7Days);
      let streak = 0;
      for (let i = last7Days.length - 1; i >= 0; i--) {
        const day = last7Days[i];
        if (i === last7Days.length - 1 && day.Hours === 0) continue;
        if (day.Hours > 0) streak++;
        else break;
      }
      setStreakCount(streak);
    } catch (err) {
      console.error("generateConsecutiveStreak error:", err);
    }
  };

  useEffect(() => {
    if (userData === null) {
      setLoading(false);
      return;
    }
    if (userData) {
      if (enrolledCourses.length > 0) getProgress();
      else setLoading(false);
      fetchRecommendations();
    }
  }, [userData, enrolledCourses]);

  if (loading) return <Loading />;

  if (!userData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
        <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md border border-gray-100">
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 mx-auto mb-6">
            <LogOut size={32} />
          </div>
          <h1 className="text-3xl font-black text-gray-800 mb-4">Unauthorized</h1>
          <p className="text-gray-500 mb-8 font-medium italic">Please establish a secure connection by logging in to access your command dashboard.</p>
          <button
            onClick={() => navigate('/')}
            className="w-full py-4 bg-[#1D1616] text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-[#D84040] transition-all shadow-xl shadow-black/10"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  // ✅ Derived Stats
  const totalCourses = enrolledCourses.length;
  const completedCourses = progressData.filter((p) => p.completed === p.total).length;
  const totalCerts = certificates?.length || 0;
  const totalLectures = progressData.reduce((sum, c) => sum + c.total, 0);
  const avgCompletionRate = progressData.length > 0
    ? Math.round(progressData.reduce((sum, c) => sum + c.progressPercent, 0) / progressData.length)
    : 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] overflow-x-hidden selection:bg-[#D84040]/10 selection:text-[#D84040]">

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">

        {/* 🚀 Welcome Hero Section */}
        <section className="relative overflow-hidden bg-[#1D1616] rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-10 md:p-14 lg:p-20 shadow-2xl text-white group">
          <div className="absolute top-0 right-0 w-full md:w-[40%] h-full bg-gradient-to-l from-[#D84040]/10 md:from-[#D84040]/20 to-transparent pointer-events-none"></div>
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#D84040]/5 blur-[120px] rounded-full group-hover:bg-[#D84040]/10 transition-all duration-1000"></div>

          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 md:gap-12">
            <div className="space-y-4 md:space-y-6 max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="w-8 md:w-12 h-1 bg-[#D84040]"></div>
                <span className="text-[9px] md:text-xs font-black uppercase tracking-[0.4em] text-[#D84040] italic leading-none">Command_Dashboard_V.02</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black italic tracking-tighter uppercase leading-[0.9] sm:leading-[0.85]">
                Welcome Back,<br />
                <span className="text-[#D84040]">{userData.name.split(' ')[0]}</span>
              </h1>
              <p className="text-gray-400 font-medium text-sm md:text-lg leading-relaxed max-w-lg">
                Your learning operation is currently at <span className="text-white font-black">{avgCompletionRate}%</span> synchronization. Establishing next nodal points...
              </p>
            </div>

            <div className="flex items-center gap-4 md:gap-6 bg-white/5 backdrop-blur-xl p-6 md:p-8 rounded-2xl md:rounded-[2rem] border border-white/10 shadow-2xl group/streak w-full lg:w-auto">
              <div className="relative shrink-0">
                <Flame size={48} className={`md:w-14 md:h-14 text-[#D84040] transition-transform duration-500 group-hover/streak:scale-125 ${streakCount > 0 ? 'animate-pulse' : 'opacity-20'}`} />
                {streakCount > 0 && <div className="absolute inset-0 bg-[#D84040]/20 blur-xl rounded-full"></div>}
              </div>
              <div>
                <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-1">Learning_Streak</p>
                <p className="text-3xl md:text-4xl font-black italic text-white leading-none">
                  {streakCount} <span className="text-xs md:text-sm uppercase tracking-widest text-[#D84040] ml-1">Days</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 📊 Intelligence Grid (Bento Style) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">

          {/* 📊 Tactical Nodal Analytics */}
          <div className="md:col-span-4 bg-[#1D1616] rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-8 shadow-2xl relative overflow-hidden group min-h-[380px] flex flex-col transition-all duration-500 hover:shadow-[#D84040]/5">
            {/* Background scanner effect */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#D84040 1px, transparent 1px), linear-gradient(90deg, #D84040 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#D84040]/10 blur-[80px] rounded-full group-hover:bg-[#D84040]/15 transition-all duration-1000"></div>

            <div className="flex flex-row justify-between items-center gap-4 mb-6 relative z-10 shrink-0">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-0.5 bg-[#D84040]"></div>
                  <h3 className="text-lg md:text-xl font-black italic text-white uppercase tracking-tighter leading-none">
                    Nodal_Analytics
                  </h3>
                </div>
                <p className="text-[8px] font-bold text-gray-500 uppercase tracking-[0.4em] italic pl-11">Sync_Matrix_V.08</p>
              </div>

              <div className="hidden xs:flex px-4 py-2 bg-white/5 border border-white/10 rounded-xl items-center gap-2">
                <Activity size={12} className="text-[#D84040] animate-pulse" />
                <span className="text-[8px] font-black text-white/40 uppercase tracking-widest">Live_Scanner</span>
              </div>
            </div>

            <div className="flex-1 min-h-[220px] relative z-10">
              <DashboardChart data={progressData} />
            </div>
          </div>

          {/* Stat Cards (Right Column) */}
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-6">
            <div className="bg-white rounded-[2rem] p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all min-h-[160px] md:h-auto group flex flex-col justify-center">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
                  <BookOpen size={20} />
                </div>
                <ArrowUpRight size={18} className="text-gray-200 group-hover:text-gray-400" />
              </div>
              <h4 className="text-[9px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total_Enrollments</h4>
              <p className="text-3xl md:text-4xl font-black italic tracking-tighter text-gray-800">{totalCourses}</p>
            </div>

            <div className="bg-white rounded-[2rem] p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all min-h-[160px] md:h-auto group flex flex-col justify-center">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white transition-all duration-500">
                  <CheckCircle size={20} />
                </div>
                <Trophy size={18} className="text-gray-200 group-hover:text-green-500" />
              </div>
              <h4 className="text-[9px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Units_Finalized</h4>
              <p className="text-3xl md:text-4xl font-black italic tracking-tighter text-gray-800">{completedCourses}</p>
            </div>
          </div>

          {/* Certificates Section */}
          <div className="sm:col-span-2 md:col-span-2 bg-[#F3F4F6] rounded-[2rem] p-8 border border-gray-200 shadow-inner group overflow-hidden relative min-h-[250px] md:h-[300px] flex flex-col justify-center">
            <div className="absolute right-[-20px] bottom-[-20px] opacity-5 rotate-12 group-hover:rotate-0 transition-transform duration-1000">
              <Award size={180} strokeWidth={1} />
            </div>
            <div className="relative z-10 space-y-4 md:space-y-6">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white flex items-center justify-center text-amber-500 shadow-xl shadow-black/5 mb-2 md:mb-4 border border-gray-200">
                <Award size={28} strokeWidth={2.5} />
              </div>
              <div>
                <h4 className="text-[9px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Issued_Credentials</h4>
                <p className="text-4xl md:text-5xl font-black italic tracking-tighter text-gray-800">{totalCerts}</p>
              </div>
              <button
                onClick={() => navigate('/my-enrollments')}
                className="flex items-center gap-2 text-[9px] md:text-[10px] font-black uppercase text-[#D84040] hover:translate-x-2 transition-transform"
              >
                View_Archive <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* 🗓️ Tactical Temporal Sync (Calendar Node) */}
          <div className="sm:col-span-2 md:col-span-4 bg-[#1D1616] rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative overflow-hidden group min-h-[300px] flex flex-col justify-center">
            {/* Background Hud Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#D84040 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#D84040]/5 blur-[80px] rounded-full"></div>

            <div className="flex flex-col xl:flex-row gap-8 md:gap-12 items-center xl:items-center h-full relative z-10">
              <div className="space-y-4 md:space-y-6 max-w-full xl:max-w-[220px] w-full text-center xl:text-left">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full">
                  <Flame size={14} className="text-[#D84040] animate-pulse" />
                  <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">Temporal_Sync_Active</span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl md:text-2xl font-black text-white uppercase italic tracking-tighter leading-none">
                    Temporal_Registry
                  </h3>
                  <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest leading-relaxed">
                    Consistent nodal synchronization required for sequence retention.
                  </p>
                </div>

                <div className="flex justify-center xl:justify-start gap-2">
                  {[0, 1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${dailyStreakData[i]?.Hours > 0 ? 'bg-[#D84040] shadow-[0_0_10px_rgba(216,64,64,0.5)]' : 'bg-white/5'}`}></div>
                  ))}
                </div>
              </div>

              <div className="flex-1 flex justify-center items-center w-full">
                <div className="grid grid-cols-7 gap-3 md:gap-4 w-full">
                  {dailyStreakData.map((d, i) => (
                    <div key={i} className="flex flex-col items-center gap-3 group/day cursor-help">
                      <span className="text-[9px] font-black text-white/20 uppercase tracking-widest group-hover/day:text-[#D84040] transition-colors">{d.day}</span>
                      <div className="relative w-full h-24 md:h-32 bg-white/5 rounded-2xl overflow-hidden border border-white/10 group-hover/day:border-[#D84040]/30 transition-all duration-500">
                        {/* Vertical Scanline Effect */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D84040]/5 to-transparent w-full h-[20%] animate-scan opacity-0 group-hover/day:opacity-100"></div>

                        <div
                          className="absolute bottom-0 w-full bg-gradient-to-t from-[#D84040] to-red-500 shadow-[0_-5px_15px_rgba(216,64,64,0.3)] transition-all duration-1000"
                          style={{ height: `${Math.min(100, (d.Hours / 4) * 100)}%` }}
                        >
                          <div className="absolute top-0 left-0 w-full h-px bg-white/40"></div>
                        </div>

                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/day:opacity-100 transition-all duration-300 backdrop-blur-[2px]">
                          <span className="text-xs font-black text-white italic">{d.Hours}H</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 🎯 Operation Roadmap (Enrolled Courses) */}
        <section className="space-y-6 md:space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 md:gap-6">
              <h2 className="text-xl md:text-3xl font-black text-gray-800 uppercase italic tracking-tighter">Current_Operations</h2>
              <div className="h-px w-20 md:w-32 bg-gray-200 hidden xs:block"></div>
            </div>
            <button
              onClick={() => navigate('/my-enrollments')}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#1D1616] text-white rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest hover:bg-[#D84040] transition-colors shadow-lg shadow-black/10"
            >
              All_Enrollments
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {progressData.slice(0, 3).map((course, idx) => (
              <div
                key={idx}
                onClick={() => navigate(`/player/${course.courseId}`)}
                className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 group cursor-pointer"
              >
                <div className="p-6 md:p-8 space-y-5 md:space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-[#1D1616] text-white flex items-center justify-center font-black text-lg md:text-xl italic group-hover:bg-[#D84040] transition-colors duration-500 shadow-lg shadow-black/10">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] md:text-xs font-black text-[#D84040] uppercase tracking-widest">{course.progressPercent}%</span>
                      <span className="text-[7px] md:text-[8px] font-bold text-gray-300 uppercase italic">Last_Sync: {new Date(course.lastUpdated).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="min-h-[3rem]">
                    <h4 className="text-lg md:text-xl font-black text-gray-800 uppercase italic tracking-tight line-clamp-2 group-hover:text-[#D84040] transition-colors leading-tight">{course.courseTitle}</h4>
                    <p className="text-[9px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 italic">{course.category}</p>
                  </div>

                  <div className="space-y-3 md:space-y-4">
                    <div className="h-2.5 md:h-3 w-full bg-gray-50 rounded-full border border-gray-100 overflow-hidden p-[2px]">
                      <div
                        className="h-full bg-gradient-to-r from-[#1D1616] to-[#D84040] rounded-full transition-all duration-1000"
                        style={{ width: `${course.progressPercent}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center text-[8px] md:text-[9px] font-black text-gray-400 uppercase tracking-[0.25em]">
                      <span>NODES: {course.completed}/{course.total}</span>
                      <span className="hidden sm:inline-block opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">RESUME_SEQUENCE <ArrowUpRight size={10} strokeWidth={3} /></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 🧭 Discovery Protocol (Recommendations) */}
        {(recommendations.length > 0 ? recommendations : recommendedCourses).length > 0 && (
          <section className="bg-white rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 border border-gray-100 shadow-sm space-y-10 md:space-y-12">
            <div className="flex flex-col gap-2">
              <h2 className="text-xl md:text-4xl font-black text-gray-800 uppercase italic tracking-tighter">Discovery_Protocol</h2>
              <p className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase tracking-[0.35em] italic">Neural-matched operations based on your current synchronization history</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {(recommendations.length > 0 ? recommendations : recommendedCourses)
                .slice(0, 4)
                .map((course) => (
                  <CourseCard key={course._id} course={course} />
                ))}
            </div>

            <div className="pt-6 md:pt-8 border-t border-gray-100 flex justify-center">
              <button
                onClick={() => navigate('/course-list')}
                className="w-full sm:w-auto flex items-center justify-center gap-4 px-8 md:px-10 py-4 md:py-5 bg-[#F8FAFC] text-gray-800 rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs hover:bg-[#1D1616] hover:text-white transition-all group"
              >
                Explore_Full_Archive <Zap size={16} className="text-[#D84040] group-hover:scale-125 transition-transform" />
              </button>
            </div>
          </section>
        )}

        {/* 🚀 System Hub (CTAs) */}
        <section className="flex flex-col sm:flex-row justify-center gap-6">
          <button
            onClick={() => navigate('/leaderboard')}
            className="w-full sm:flex-1 bg-white border border-gray-100 p-6 md:p-8 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all group overflow-hidden relative"
          >
            <div className="absolute right-[-10px] top-[-10px] opacity-5 group-hover:opacity-10 transition-opacity"><Trophy size={80} /></div>
            <div className="flex items-center gap-4 md:gap-6 relative z-10">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-cyan-50 flex items-center justify-center text-cyan-500 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-500">
                <Trophy size={24} />
              </div>
              <div className="text-left">
                <h4 className="text-[9px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest">Global_Rank</h4>
                <p className="text-lg md:text-xl font-black italic tracking-tight text-gray-800 uppercase">Leaderboard</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate('/tracks')}
            className="w-full sm:flex-1 bg-white border border-gray-100 p-6 md:p-8 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all group overflow-hidden relative"
          >
            <div className="absolute right-[-10px] top-[-10px] opacity-5 group-hover:opacity-10 transition-opacity"><Compass size={80} /></div>
            <div className="flex items-center gap-4 md:gap-6 relative z-10">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all duration-500">
                <Layout size={24} />
              </div>
              <div className="text-left">
                <h4 className="text-[9px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest">Career_Paths</h4>
                <p className="text-lg md:text-xl font-black italic tracking-tight text-gray-800 uppercase">Tracks_Page</p>
              </div>
            </div>
          </button>
        </section>

      </main>

      <Footer />

      <style>{`
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #D8404033; border-radius: 99px; }
          @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
          main > section { animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
          main > section:nth-child(1) { animation-delay: 0.1s; }
          main > section:nth-child(2) { animation-delay: 0.2s; }
          main > section:nth-child(3) { animation-delay: 0.3s; }
          main > section:nth-child(4) { animation-delay: 0.4s; }
          main > section:nth-child(5) { animation-delay: 0.5s; }
       `}</style>
    </div>
  );
};

export default StudentDashboard;

