import React, { useContext, useEffect, useState } from "react";
import Footer from "../../components/student/Footer";
import { assets } from "../../assets/assets";
import CourseCard from "../../components/student/CourseCard";
import { AppContext } from "../../context/AppContext";
import { useParams } from "react-router-dom";
import SearchBar from "../../components/student/SearchBar";
import Loading from "../../components/student/Loading";

const CoursesList = () => {
  const { input } = useParams();
  const {
    allCourses,
    navigate,
    backendUrl,
    loadingRecommendations,
    userData,
    recommendations,
    fetchRecommendations,
    isEducator,
  } = useContext(AppContext);

  const [filteredCourse, setFilteredCourse] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recommendationError, setRecommendationError] = useState(false);

  useEffect(() => {
    if (allCourses && allCourses.length > 0) {
      const tempCourses = allCourses.slice();
      const updated = input
        ? tempCourses.filter((item) =>
          item.courseTitle.toLowerCase().includes(input.toLowerCase())
        )
        : tempCourses;

      setFilteredCourse(updated);

      const timer = setTimeout(() => {
        setLoading(false);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [allCourses, input]);

  useEffect(() => {
    const fetchSafely = async () => {
      try {
        setRecommendationError(false);
        if (userData && !isEducator) {
          await fetchRecommendations();
        }
      } catch (err) {
        console.warn("⚠️ Recommendation fetch failed:", err.message);
        setRecommendationError(true);
      }
    };
    fetchSafely();
  }, [userData, isEducator]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="bg-white selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">
      <div className="relative md:px-36 px-8 py-20 text-left min-h-screen">

        {/* Header Node */}
        <div className="flex flex-col gap-4 mb-16 border-b-4 border-[#4B87F8]/5 pb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-1 bg-[#4B87F8]"></div>
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.5em] text-[#4B87F8] italic">Courses</span>
          </div>
          <h1 className="text-4xl md:text-8xl font-black uppercase italic tracking-tighter text-[#1D1616] leading-[0.85]">
            COURSE <span className="text-[#4B87F8]">CATALOG</span>
          </h1>
          <div className="flex items-center gap-4 mt-6">
            <span onClick={() => navigate("/")} className="text-[10px] font-black uppercase text-[#4B87F8] cursor-pointer hover:bg-[#B0E0E6]/20 px-3 py-1 rounded transition-all">HOME</span>
            <span className="text-[10px] font-black text-[#4B87F8]/20">/</span>
            <span className="text-[10px] font-black uppercase text-[#4B87F8]/40 italic tracking-widest">Library</span>
          </div>
        </div>

        {/* Search Operations Environment */}
        <div className="flex flex-col md:flex-row items-center gap-8 w-full mb-20 p-8 bg-[#B0E0E6]/10 border-4 border-[#4B87F8]/5 rounded-[3.5rem] shadow-sm">
          <div className="flex flex-col px-8 border-r-4 border-[#4B87F8]/10 hidden md:flex">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/30 mb-1">FILTER</span>
            <span className="text-[12px] font-black uppercase text-[#1D1616] italic">Search Catalog</span>
          </div>
          <div className="flex-grow w-full md:w-auto">
            <SearchBar data={input} />
          </div>
          <div className="hidden lg:flex gap-2 px-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-1.5 h-10 bg-[#4B87F8]/5" style={{ opacity: 0.1 + (i * 0.1) }}></div>
            ))}
          </div>
        </div>

        {/* Filter Indicator Label */}
        {input && (
          <div className="inline-flex items-center gap-8 px-10 py-4 bg-white border-2 border-[#4B87F8]/10 rounded-[2rem] shadow-[10px_10px_0_0_#4B87F805] mb-20 animate-in fade-in slide-in-from-left-4 duration-500">
            <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase tracking-widest text-[#4B87F8]/40">Active Filter</span>
              <span className="text-sm font-black uppercase text-[#1D1616] italic tracking-tighter">Searching: {input}</span>
            </div>
            <button
              onClick={() => navigate("/course-list")}
              className="px-10 py-4 bg-[#1D1616] text-white font-black uppercase tracking-widest text-[10px] rounded-2xl hover:bg-[#4B87F8] shadow-[6px_6px_0_0_#FFD700] hover:shadow-none translate-y-0 hover:translate-x-1 hover:translate-y-1 transition-all"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* ✅ Dynamic Recommendations Module */}
        {userData && !isEducator && (
          <div className="mb-32">
            <div className="flex items-center gap-8 mb-16">
              <div className="h-1 flex-grow bg-gradient-to-r from-transparent to-[#4B87F8]/10 rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-black uppercase italic px-10 py-4 border-2 border-[#4B87F8]/10 bg-white text-[#4B87F8] rounded-3xl shadow-sm tracking-tighter">
                Recommended <span className="text-[#1D1616]">For You</span>
                <div className="w-12 h-1 bg-[#FFD700] mx-auto mt-2 rounded-full"></div>
              </h2>
              <div className="h-1 flex-grow bg-gradient-to-l from-transparent to-[#4B87F8]/10 rounded-full"></div>
            </div>

            {loadingRecommendations ? (
              <Loading />
            ) : recommendationError ? (
              <div className="p-12 bg-[#B0E0E6]/5 border-4 border-[#4B87F8]/5 rounded-[3rem] shadow-inner text-center">
                <div className="flex items-center justify-center gap-4 mb-6 text-[#4B87F8]">
                  <div className="w-3 h-3 bg-[#4B87F8] rounded-full animate-ping"></div>
                  <h3 className="font-black uppercase tracking-[0.5em] text-sm">Loading...</h3>
                </div>
                <p className="text-[11px] font-black text-[#4B87F8]/30 uppercase tracking-[0.2em] italic max-w-lg mx-auto">
                  We're finding the best courses for you. Please wait.
                </p>
              </div>
            ) : recommendations && recommendations.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
                {recommendations.map((course, index) => (
                  <div key={String(course._id || index)} className="group">
                    <CourseCard course={course} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-20 border-4 border-[#4B87F8]/5 border-dashed rounded-[3.5rem] text-center bg-[#B0E0E6]/5">
                <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[#4B87F8]/20 italic">No recommendations yet</p>
              </div>
            )}
          </div>
        )}

        {/* ✅ Primary Program Catalog Grid */}
        <div className="mb-32">
          <div className="flex items-center justify-between mb-16 border-b-4 border-[#4B87F8]/5 pb-10">
            <div className="space-y-3">
              <h2 className="text-3xl md:text-5xl font-black uppercase italic text-[#1D1616] tracking-tighter">
                {userData && !isEducator
                  ? <><span className="text-[#4B87F8]">MY</span> COURSES</>
                  : <><span className="text-[#4B87F8]">ALL</span> COURSES</>}
              </h2>
              <div className="flex items-center gap-3">
                <div className="w-10 h-[2px] bg-[#FFD700]"></div>
                <p className="text-[10px] font-black uppercase text-[#4B87F8]/40 tracking-[0.4em] italic">Total Courses: {filteredCourse.length}</p>
              </div>
            </div>
            <div className="hidden md:flex gap-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-2 h-10 bg-[#B0E0E6]/20 rounded-full" style={{ opacity: 1 - (i * 0.15) }}></div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
            {filteredCourse.map((course, index) => (
              <div key={index}>
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CoursesList;
