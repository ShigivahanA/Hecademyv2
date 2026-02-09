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
    <div className="bg-[#F5F5F7] min-h-screen">
      <div className="relative md:px-36 px-8 py-20 text-left">

        {/* Environment Header */}
        <div className="flex flex-col gap-2 mb-20 border-b-4 border-[#1D1616] pb-10">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[#D84040]"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#1D1616]/40">CURRICULUM_SCAN // SYSTEM_MAP</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-[#1D1616] leading-none">
            LEARNING_<span className="text-[#D84040]">TRACKS</span>
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <span onClick={() => navigate("/")} className="text-[10px] font-black uppercase text-[#D84040] cursor-pointer hover:underline">ROOT_DIR</span>
            <span className="text-[10px] font-black opacity-20">/</span>
            <span onClick={() => navigate("/tracks")} className="text-[10px] font-black uppercase opacity-60 cursor-pointer">TRACKS_DIR</span>
          </div>
        </div>

        {/* ===== Tracks Section ===== */}
        {learningTracks.map((track, idx) => {
          const courses = trackCourses[track.id] || [];
          if (!courses.length) return null;

          const visibleCourses = courses.slice(0, 4);
          const extraCount = courses.length - visibleCourses.length;

          return (
            <div
              key={track.id}
              className="mb-24 relative"
            >
              {/* Technical Section Label */}
              <div className="absolute -left-12 top-0 h-full w-1 bg-[#1D1616]/5 hidden md:block"></div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-l-4 border-[#D84040] pl-6">
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-[10px] font-black text-[#D84040] opacity-40">STATION_0{idx + 1}</span>
                    <div className="h-px w-10 bg-[#D84040]/20"></div>
                  </div>
                  <h2 className="text-3xl font-black uppercase italic text-[#1D1616]" >
                    {track.title}
                  </h2>
                  <p className="text-[11px] font-bold text-gray-400 uppercase leading-snug max-w-2xl mt-2">
                    {track.description}
                  </p>
                </div>

                <div className="flex flex-col items-end shrink-0">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#1D1616]/40 mb-1">MANIFEST_SIZE</span>
                  <div className="px-4 py-1 bg-[#1D1616] text-[#EEEEEE] text-xs font-black uppercase italic tracking-tighter shadow-[4px_4px_0_0_#D84040]">
                    {courses.length} MODULES_LOCATED
                  </div>
                </div>
              </div>

              {/* Course Grid Overlay */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {visibleCourses.map((course) => (
                  <div key={course._id} className="hover:-translate-y-2 transition-transform duration-300">
                    <CourseCard course={course} />
                  </div>
                ))}
              </div>

              <div className="mt-10 flex items-center justify-between border-t-2 border-[#1D1616]/5 pt-6">
                <div className="flex gap-1">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="w-1.5 h-3 bg-[#1D1616]/10"></div>
                  ))}
                </div>

                <button
                  onClick={() => navigate(`/tracks/${track.id}`)}
                  className="group relative px-8 py-3 bg-white border-2 border-[#1D1616] text-[10px] font-black uppercase tracking-widest transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1D1616] active:translate-y-0 active:shadow-none"
                >
                  {extraCount > 0 ? (
                    <span>+ {extraCount} More Archives Found →</span>
                  ) : (
                    <span>Expand Path Profile →</span>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Footer />
    </div>
  );
};

export default TracksPage;
