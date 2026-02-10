import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { learningTracks } from "../../assets/assets";
import CourseCard from "../../components/student/CourseCard";
import Footer from "../../components/student/Footer";
import Loading from "../../components/student/Loading";

const TracksPage = () => {
  const { allCourses, loadingUser, navigate } = useContext(AppContext);
  const [trackCourses, setTrackCourses] = useState({});
  const [pageLoading, setPageLoading] = useState(true);

  // 🧭 Page intro loader (2 seconds)
  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setPageLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // 🧠 Strict Tag Matching for Tracks
  useEffect(() => {
    if (allCourses?.length) {
      const grouped = {};

      learningTracks.forEach((track) => {
        const trackTags = track.tags.map((t) =>
          t.toLowerCase().trim().replace(/[^a-z0-9+]/g, "")
        );

        const matched = allCourses.filter(
          (course) =>
            Array.isArray(course.tags) &&
            course.tags.some((tag) =>
              trackTags.includes(
                tag.toLowerCase().trim().replace(/[^a-z0-9+]/g, "")
              )
            )
        );

        grouped[track.id] = matched;
      });

      setTrackCourses(grouped);
    }
  }, [allCourses]);

  if (loadingUser || pageLoading) {
    return <Loading />;
  }

  return (
    <div className="bg-white min-h-screen selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">
      <div className="relative md:px-36 px-8 py-20 text-left">

        {/* Header Environment */}
        <div className="flex flex-col gap-4 mb-24 border-b-4 border-[#4B87F8]/5 pb-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-1 bg-[#4B87F8]"></div>
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.5em] text-[#4B87F8] italic">Expert Specializations</span>
          </div>
          <h1 className="text-4xl md:text-8xl font-black uppercase italic tracking-tighter text-[#4B87F8] leading-[0.85]">
            LEARNING <span className="text-[#FFD700]">JOURNEYS</span>
          </h1>
          <div className="flex items-center gap-4 mt-6">
            <span onClick={() => navigate("/")} className="text-[10px] font-black uppercase text-[#4B87F8] cursor-pointer hover:bg-[#B0E0E6]/20 px-3 py-1 rounded transition-all">HOME</span>
            <span className="text-[10px] font-black text-[#4B87F8]/20">/</span>
            <span onClick={() => navigate("/tracks")} className="text-[10px] font-black uppercase text-[#4B87F8]/40 italic tracking-widest">COURSES</span>
          </div>
        </div>

        {/* ===== Specialization Paths Section ===== */}
        <div className="space-y-32">
          {learningTracks.map((track, idx) => {
            const courses = trackCourses[track.id] || [];
            if (!courses.length) return null;

            const visibleCourses = courses.slice(0, 4);
            const extraCount = courses.length - visibleCourses.length;

            return (
              <div
                key={track.id}
                className="relative group"
              >
                {/* Visual Section Axis */}
                <div className="absolute -left-12 top-0 h-full w-[2px] bg-gradient-to-b from-[#4B87F8] to-transparent hidden md:block opacity-20"></div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16 border-l-4 border-[#FFD700] pl-8">
                  <div className="flex-grow space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-black text-[#4B87F8] uppercase tracking-[0.4em] italic mb-1 opacity-60">Module 0{idx + 1}</span>
                      <div className="h-[2px] w-12 bg-[#4B87F8]/10 rounded-full"></div>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black uppercase italic text-[#4B87F8] tracking-tighter leading-none" >
                      {track.title}
                    </h2>
                    <p className="text-sm md:text-base font-bold text-[#4B87F8]/40 uppercase leading-snug max-w-3xl italic tracking-tight">
                      {track.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-end shrink-0 gap-2">
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/40 italic">Available Tracks</span>
                    <div className="px-6 py-3 bg-[#4B87F8] text-white text-[10px] font-black uppercase italic tracking-[0.2em] shadow-[12px_12px_0_0_#B0E0E6] rounded-2xl border-2 border-[#4B87F8] hover:bg-[#FFD700] hover:text-[#4B87F8] hover:border-[#FFD700] transition-all">
                      {courses.length} Specialties
                    </div>
                  </div>
                </div>

                {/* Course Grid Environment */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
                  {visibleCourses.map((course) => (
                    <div key={course._id} className="group">
                      <CourseCard course={course} />
                    </div>
                  ))}
                </div>

                <div className="mt-16 flex items-center justify-between border-t-4 border-[#4B87F8]/5 pt-8">
                  <div className="flex gap-2">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="w-2 h-6 bg-[#B0E0E6]/20 rounded-full" style={{ opacity: 0.2 + (i * 0.15) }}></div>
                    ))}
                  </div>

                  <button
                    onClick={() => navigate(`/tracks/${track.id}`)}
                    className="group relative px-10 py-5 bg-white border-2 border-[#4B87F8]/10 text-[10px] font-black uppercase tracking-[0.3em] italic text-[#4B87F8] transition-all hover:bg-[#4B87F8] hover:text-white hover:-translate-y-2 hover:shadow-[15px_15px_0_0_#B0E0E6]/10 active:translate-y-0 active:shadow-none rounded-2xl"
                  >
                    {extraCount > 0 ? (
                      <span className="flex items-center gap-3">+ {extraCount} More Courses <ChevronRight size={14} /></span>
                    ) : (
                      <span className="flex items-center gap-3">View Full Path <ChevronRight size={14} /></span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TracksPage;

const ChevronRight = ({ size = 16, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 18l6-6-6-6" />
  </svg>
);
