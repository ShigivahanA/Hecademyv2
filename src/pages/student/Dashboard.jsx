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
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#B0E0E6]/10 p-6">
        <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md border border-[#4B87F8]/10">
          <div className="w-16 h-16 bg-[#B0E0E6]/20 rounded-2xl flex items-center justify-center text-[#4B87F8] mx-auto mb-6">
            <LogOut size={32} />
          </div>
          <h1 className="text-3xl font-black text-[#4B87F8] mb-4">Unauthorized</h1>
          <p className="text-[#4B87F8]/60 mb-8 font-medium italic">Please log in to access your student dashboard.</p>
          <button
            onClick={() => navigate('/')}
            className="w-full py-4 bg-[#4B87F8] text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all shadow-xl shadow-[#4B87F8]/10"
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
    <div className="min-h-screen bg-[#B0E0E6]/10 flex flex-col selection:bg-[#4B87F8]/10 selection:text-[#4B87F8] relative overflow-hidden">
      {/* 🌀 Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] rotate-12 border-[100px] border-[#4B87F8]"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] border-[50px] border-[#4B87F8] rounded-full translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">

        {/* 🚀 Welcome Hero Section */}
        <section className="relative overflow-hidden bg-white border-[4px] border-[#4B87F8] rounded-[2.5rem] p-8 sm:p-12 shadow-[20px_20px_0_0_#4B87F8] hover:shadow-[24px_24px_0_0_#FFD700] transition-all duration-500 group">
          <div className="absolute top-0 right-0 w-full md:w-[40%] h-full bg-gradient-to-l from-[#4B87F8]/5 to-transparent pointer-events-none"></div>

          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
            <div className="space-y-6 max-w-2xl">
              <div className="flex items-center gap-3 px-4 py-1.5 bg-[#B0E0E6]/10 border-2 border-[#4B87F8]/10 rounded-xl w-fit">
                <Layout size={14} className="text-[#4B87F8] animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Learning Dashboard</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black italic tracking-tighter uppercase leading-[0.8] text-[#4B87F8]">
                Welcome Back,<br />
                <span className="relative inline-block mt-2">
                  {userData.name.split(' ')[0]}
                  <div className="absolute -bottom-2 left-0 w-full h-3 bg-[#FFD700] -z-10 skew-x-[-20deg]"></div>
                </span>
              </h1>

              <p className="text-[#4B87F8]/60 font-medium text-base md:text-xl leading-relaxed max-w-lg italic">
                Your progress is at <span className="text-[#4B87F8] font-black">{avgCompletionRate}%</span>. Keep reaching for your goals!
              </p>
            </div>

            <div className="flex items-center gap-6 bg-[#B0E0E6]/10 p-8 rounded-[2rem] border-[3px] border-[#4B87F8]/10 shadow-inner group/streak w-full lg:w-auto">
              <div className="relative shrink-0">
                <Flame size={48} className={`md:w-16 md:h-16 text-[#FFD700] transition-transform duration-500 group-hover/streak:scale-125 ${streakCount > 0 ? 'animate-pulse' : 'opacity-20'}`} />
                {streakCount > 0 && <div className="absolute inset-0 bg-[#FFD700]/10 blur-xl rounded-full"></div>}
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/40 mb-1">Current Streak</p>
                <p className="text-4xl md:text-5xl font-black italic text-[#4B87F8] leading-none">
                  {streakCount} <span className="text-sm md:text-base uppercase tracking-widest text-[#FFD700] ml-1">Days</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 📊 Intelligence Grid (Bento Style) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">

          {/* 📊 Progress Overview */}
          <div className="md:col-span-4 bg-white rounded-[2.5rem] p-8 shadow-[16px_16px_0_0_#4B87F8] border-[4px] border-[#4B87F8] relative overflow-hidden group min-h-[400px] flex flex-col transition-all duration-500 hover:shadow-[20px_20px_0_0_#FFD700]">
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#4B87F8 1px, transparent 1px), linear-gradient(90deg, #4B87F8 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="flex flex-row justify-between items-center gap-4 mb-8 relative z-10 shrink-0">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-1 bg-[#4B87F8]"></div>
                  <h3 className="text-xl md:text-2xl font-black italic text-[#4B87F8] uppercase tracking-tighter leading-none">
                    Learning Progress
                  </h3>
                </div>
                <p className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.4em] italic pl-12">Session Analytics</p>
              </div>

              <div className="hidden xs:flex px-4 py-2 bg-[#B0E0E6]/10 border-[2px] border-[#4B87F8]/10 rounded-xl items-center gap-3">
                <Activity size={14} className="text-[#4B87F8] animate-pulse" />
                <span className="text-[10px] font-black text-[#4B87F8] uppercase tracking-widest">Live Sync</span>
              </div>
            </div>

            <div className="flex-1 min-h-[250px] relative z-10">
              <DashboardChart data={progressData} />
            </div>
          </div>

          {/* Stat Cards (Right Column) */}
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-6">
            <div className="bg-white rounded-[2rem] p-8 border-[4px] border-[#4B87F8] shadow-[12px_12px_0_0_#4B87F8] hover:shadow-[16px_16px_0_0_#FFD700] transition-all group flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-[#4B87F8]/5 skew-x-[-20deg] translate-x-12"></div>
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#B0E0E6]/20 flex items-center justify-center text-[#4B87F8] group-hover:bg-[#4B87F8] group-hover:text-white border-[2px] border-[#4B87F8]/10 transition-all duration-500">
                  <BookOpen size={24} />
                </div>
                <ArrowUpRight size={20} className="text-[#4B87F8]/40 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="relative z-10">
                <h4 className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest mb-1">Enrolled Courses</h4>
                <p className="text-4xl md:text-5xl font-black italic tracking-tighter text-[#4B87F8]">{totalCourses}</p>
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-8 border-[4px] border-[#4B87F8] shadow-[12px_12px_0_0_#4B87F8] hover:shadow-[16px_16px_0_0_#FFD700] transition-all group flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-green-500/5 skew-x-[-20deg] translate-x-12"></div>
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white border-[2px] border-green-500/10 transition-all duration-500">
                  <CheckCircle size={24} />
                </div>
                <Trophy size={20} className="text-green-500/40 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="relative z-10">
                <h4 className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest mb-1">Courses Completed</h4>
                <p className="text-4xl md:text-5xl font-black italic tracking-tighter text-[#4B87F8]">{completedCourses}</p>
              </div>
            </div>
          </div>

          {/* Certificates Section */}
          <div className="sm:col-span-2 md:col-span-2 bg-[#B0E0E6]/10 rounded-[2rem] p-8 border border-[#4B87F8]/10 shadow-inner group overflow-hidden relative min-h-[250px] md:h-[300px] flex flex-col justify-center">
            <div className="absolute right-[-20px] bottom-[-20px] opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-1000">
              <Award size={180} strokeWidth={1} className="text-[#4B87F8]" />
            </div>
            <div className="relative z-10 space-y-4 md:space-y-6">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white flex items-center justify-center text-[#FFD700] shadow-xl shadow-[#4B87F8]/5 mb-2 md:mb-4 border border-[#4B87F8]/10">
                <Award size={28} strokeWidth={2.5} />
              </div>
              <div>
                <h4 className="text-[9px] md:text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest mb-1">Certificates</h4>
                <p className="text-4xl md:text-5xl font-black italic tracking-tighter text-[#4B87F8]">{totalCerts}</p>
              </div>
              <button
                onClick={() => navigate('/my-enrollments')}
                className="flex items-center gap-2 text-[9px] md:text-[10px] font-black uppercase text-[#4B87F8] hover:translate-x-2 transition-transform"
              >
                View All <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* 🗓️ Weekly Activity Log */}
          <div className="sm:col-span-2 md:col-span-4 bg-white rounded-[2.5rem] p-10 shadow-[16px_16px_0_0_#4B87F8] border-[4px] border-[#4B87F8] relative overflow-hidden group min-h-[350px] flex flex-col justify-center hover:shadow-[20px_20px_0_0_#FFD700] transition-all duration-500">
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4B87F8 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            <div className="flex flex-col xl:flex-row gap-10 items-center h-full relative z-10">
              <div className="space-y-6 max-w-full xl:max-w-[240px] w-full text-center xl:text-left">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-[#FFD700]/10 border-[2px] border-[#FFD700]/20 rounded-xl">
                  <Activity size={14} className="text-[#FFD700] animate-pulse" />
                  <span className="text-[10px] font-black text-[#4B87F8] uppercase tracking-widest">Active Tracking</span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl md:text-3xl font-black text-[#4B87F8] uppercase italic tracking-tighter leading-none">
                    Weekly Recap
                  </h3>
                  <p className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest leading-relaxed italic">
                    Consistency is the key to mastering new skills.
                  </p>
                </div>

                <div className="flex justify-center xl:justify-start gap-2.5">
                  {[...Array(7)].map((_, i) => (
                    <div key={i} className={`w-3 h-3 rounded-full transition-all duration-500 border-2 ${dailyStreakData[i]?.Hours > 0 ? 'bg-[#FFD700] border-[#FFD700] shadow-[0_0_12px_rgba(255,215,0,0.6)]' : 'bg-transparent border-[#4B87F8]/10'}`}></div>
                  ))}
                </div>
              </div>

              <div className="flex-1 flex justify-center items-center w-full">
                <div className="grid grid-cols-7 gap-4 md:gap-6 w-full">
                  {dailyStreakData.map((d, i) => (
                    <div key={i} className="flex flex-col items-center gap-4 group/day cursor-pointer">
                      <span className="text-[10px] font-black text-[#4B87F8]/30 uppercase tracking-widest group-hover/day:text-[#4B87F8] transition-colors">{d.day}</span>
                      <div className="relative w-full h-32 md:h-40 bg-[#B0E0E6]/10 rounded-2xl overflow-hidden border-[2px] border-[#4B87F8]/10 group-hover/day:border-[#4B87F8]/40 transition-all duration-500">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#4B87F8]/5 to-transparent w-full h-[30%] animate-scan opacity-0 group-hover/day:opacity-100"></div>

                        <div
                          className="absolute bottom-0 w-full bg-gradient-to-t from-[#4B87F8] to-[#B0E0E6] shadow-[0_-5px_20px_rgba(75,135,248,0.2)] transition-all duration-1000"
                          style={{ height: `${Math.min(100, (d.Hours / 4) * 100)}%` }}
                        >
                          <div className="absolute top-0 left-0 w-full h-1 bg-white/40"></div>
                        </div>

                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/day:opacity-100 transition-all duration-300 backdrop-blur-[4px] bg-white/10">
                          <span className="text-sm font-black text-[#4B87F8] italic">{d.Hours}H</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 🎯 Current Learning Path */}
        <section className="space-y-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b-[4px] border-[#4B87F8]/10 pb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#4B87F8] rounded-xl flex items-center justify-center text-white shadow-lg">
                <BookOpen size={24} />
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-[#4B87F8] uppercase italic tracking-tighter">My Active Courses</h2>
            </div>

            <button
              onClick={() => navigate('/my-enrollments')}
              className="group relative px-10 py-5 bg-[#4B87F8] text-white text-[12px] font-black uppercase tracking-widest italic shadow-[8px_8px_0_0_#FFD700] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all rounded-2xl border-[3px] border-white"
            >
              All Enrollments
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {progressData.slice(0, 3).map((course, idx) => (
              <div
                key={idx}
                onClick={() => navigate(`/player/${course.courseId}`)}
                className="bg-white rounded-[2.5rem] overflow-hidden border-[4px] border-[#4B87F8] shadow-[12px_12px_0_0_#4B87F8] hover:shadow-[16px_16px_0_0_#FFD700] transition-all duration-500 group cursor-pointer relative"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#4B87F8]/5 -skew-x-12 translate-x-12 -translate-y-12 transition-transform group-hover:translate-x-8 group-hover:-translate-y-8"></div>

                <div className="p-8 md:p-10 space-y-8 relative z-10">
                  <div className="flex justify-between items-start">
                    <div className="w-16 h-16 rounded-2xl bg-[#B0E0E6]/20 text-[#4B87F8] flex items-center justify-center font-black text-2xl italic group-hover:bg-[#4B87F8] group-hover:text-white border-[3px] border-[#4B87F8]/10 transition-all duration-500">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-sm font-black text-[#4B87F8] uppercase tracking-widest">{course.progressPercent}%</span>
                      <span className="text-[10px] font-bold text-[#4B87F8]/30 uppercase italic">ID: {course.courseId.slice(-6).toUpperCase()}</span>
                    </div>
                  </div>

                  <div className="min-h-[4rem] space-y-2">
                    <h4 className="text-2xl md:text-3xl font-black text-[#4B87F8] uppercase italic tracking-tighter line-clamp-2 group-hover:text-[#FFD700] transition-colors leading-[0.9]">{course.courseTitle}</h4>
                    <p className="text-[11px] font-black text-[#4B87F8]/40 uppercase tracking-[0.3em] italic">{course.category}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="h-4 w-full bg-[#B0E0E6]/10 rounded-full border-[2px] border-[#4B87F8]/10 overflow-hidden p-[3px]">
                      <div
                        className="h-full bg-gradient-to-r from-[#4B87F8] to-[#B0E0E6] rounded-full transition-all duration-1000 relative"
                        style={{ width: `${course.progressPercent}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.3em]">
                      <span>UNITS: {course.completed}/{course.total}</span>
                      <span className="hidden sm:flex opacity-0 group-hover:opacity-100 transition-all items-center gap-2 translate-x-4 group-hover:translate-x-0">RESUME_STUDY <ArrowUpRight size={14} strokeWidth={3} /></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 🧭 Course Discovery */}
        {(recommendations.length > 0 ? recommendations : recommendedCourses).length > 0 && (
          <section className="bg-white rounded-[3rem] p-10 md:p-16 border-[4px] border-[#4B87F8] shadow-[20px_20px_0_0_#4B87F8] space-y-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#B0E0E6]/10 blur-[80px] -z-10"></div>

            <div className="flex flex-col gap-3">
              <h2 className="text-3xl md:text-5xl font-black text-[#4B87F8] uppercase italic tracking-tighter">Recommended Projects</h2>
              <p className="text-[11px] font-black text-[#4B87F8]/40 uppercase tracking-[0.4em] italic">Hand-picked modules based on your profile analytics</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
              {(recommendations.length > 0 ? recommendations : recommendedCourses)
                .slice(0, 4)
                .map((course) => (
                  <CourseCard key={course._id} course={course} />
                ))}
            </div>

            <div className="pt-10 border-t-[3px] border-[#4B87F8]/10 flex justify-center">
              <button
                onClick={() => navigate('/course-list')}
                className="group relative px-12 py-6 bg-[#B0E0E6]/20 text-[#4B87F8] rounded-2xl font-black uppercase tracking-[0.4em] text-[11px] italic transition-all border-[3px] border-[#4B87F8]/20 hover:border-[#4B87F8] hover:bg-white hover:-translate-y-1"
              >
                <div className="flex items-center gap-4">
                  Explore Full Archive
                  <Zap size={18} className="text-[#FFD700] group-hover:scale-125 transition-transform" />
                </div>
              </button>
            </div>
          </section>
        )}

        {/* 🚀 Quick Navigation Hub */}
        <section className="flex flex-col sm:flex-row justify-center gap-8">
          <button
            onClick={() => navigate('/leaderboard')}
            className="w-full sm:flex-1 bg-white border-[4px] border-[#4B87F8] p-8 rounded-[2.5rem] shadow-[12px_12px_0_0_#4B87F8] hover:shadow-[16px_16px_0_0_#FFD700] transition-all group overflow-hidden relative"
          >
            <div className="absolute right-[-20px] top-[-20px] opacity-10 group-hover:opacity-30 transition-all group-hover:scale-110"><Trophy size={100} className="text-[#4B87F8]" /></div>
            <div className="flex items-center gap-6 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[#B0E0E6]/20 flex items-center justify-center text-[#4B87F8] group-hover:bg-[#4B87F8] group-hover:text-white border-[2px] border-[#4B87F8]/10 transition-all duration-500">
                <Trophy size={28} />
              </div>
              <div className="text-left">
                <h4 className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest mb-1">Global Standings</h4>
                <p className="text-2xl font-black italic tracking-tighter text-[#4B87F8] uppercase">Leaderboard</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate('/tracks')}
            className="w-full sm:flex-1 bg-white border-[4px] border-[#4B87F8] p-8 rounded-[2.5rem] shadow-[12px_12px_0_0_#4B87F8] hover:shadow-[16px_16px_0_0_#FFD700] transition-all group overflow-hidden relative"
          >
            <div className="absolute right-[-20px] top-[-20px] opacity-10 group-hover:opacity-30 transition-all group-hover:scale-110"><Compass size={100} className="text-[#4B87F8]" /></div>
            <div className="flex items-center gap-6 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[#B0E0E6]/20 flex items-center justify-center text-[#4B87F8] group-hover:bg-[#4B87F8] group-hover:text-white border-[2px] border-[#4B87F8]/10 transition-all duration-500">
                <Compass size={28} />
              </div>
              <div className="text-left">
                <h4 className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest mb-1">Learning Paths</h4>
                <p className="text-2xl font-black italic tracking-tighter text-[#4B87F8] uppercase">Explore Tracks</p>
              </div>
            </div>
          </button>
        </section>

      </main>

      <Footer />

      <style>{`
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #4B87F833; border-radius: 99px; }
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

