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
    <div className="bg-[#F5F5F7]">
      <div className="relative md:px-36 px-8 py-20 text-left min-h-screen">

        {/* Environment Header */}
        <div className="flex flex-col gap-2 mb-10">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[#D84040]"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#1D1616]/40">ARCHIVE_INDEX // MASTER_REGISTRY</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-[#1D1616] leading-none">
            COURSE_<span className="text-[#D84040]">CATALOG</span>
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <span onClick={() => navigate("/")} className="text-[10px] font-black uppercase text-[#D84040] cursor-pointer hover:underline">ROOT_DIR</span>
            <span className="text-[10px] font-black opacity-20">/</span>
            <span className="text-[10px] font-black uppercase opacity-60">ARCHIVE_LIST</span>
          </div>
        </div>

        {/* Search Operations Row */}
        <div className="flex flex-col md:flex-row items-center gap-6 w-full mb-16 border-y-4 border-[#1D1616] py-6 bg-white shadow-[8px_8px_0_0_rgba(29,22,22,0.02)]">
          <div className="flex flex-col px-6 border-r-4 border-[#1D1616] hidden md:flex">
            <span className="text-[8px] font-black uppercase tracking-widest opacity-40">SEARCH_QUERY_OP</span>
            <span className="text-[10px] font-black uppercase text-[#1D1616]">INIT_SEARCH_PROTOCOL</span>
          </div>
          <div className="flex-grow w-full md:w-auto px-4">
            <SearchBar data={input} />
          </div>
          <div className="hidden lg:flex gap-2 px-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-1 h-8 bg-[#1D1616]/10"></div>
            ))}
          </div>
        </div>

        {/* Search Filter Chip */}
        {input && (
          <div className="inline-flex items-center gap-4 px-6 py-2 border-4 border-[#1D1616] bg-white shadow-[4px_4px_0_0_#D84040] mb-16">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#1D1616]">FILTER: {input}</span>
            <img
              onClick={() => navigate("/course-list")}
              className="w-3 h-3 cursor-pointer hover:scale-125 transition-transform"
              src={assets.cross_icon}
              alt="clear filter"
            />
          </div>
        )}

        {/* ✅ Recommendations Section */}
        {userData && !isEducator && (
          <div className="mb-24">
            <div className="flex items-center gap-4 mb-10">
              <div className="h-0.5 flex-grow bg-[#1D1616]/10"></div>
              <h2 className="text-xl font-black uppercase italic px-4 py-2 border-2 border-[#1D1616] bg-[#1D1616] text-white">
                INTEL_REC // RECOMMENDED
              </h2>
              <div className="h-0.5 flex-grow bg-[#1D1616]/10"></div>
            </div>

            {loadingRecommendations ? (
              <Loading />
            ) : recommendationError ? (
              <div className="p-8 bg-white border-4 border-[#1D1616] shadow-[8px_8px_0_0_#D84040]">
                <div className="flex items-center gap-3 mb-4 text-[#D84040]">
                  <span className="animate-pulse">●</span>
                  <h3 className="font-black uppercase tracking-widest text-sm">Engine Warmup in Progress</h3>
                </div>
                <p className="text-[11px] font-bold text-gray-400 uppercase leading-relaxed max-w-lg">
                  Recommendation service initialization detected. Mapping user synaptic weights. Expected data availability: T-60s.
                </p>
              </div>
            ) : recommendations && recommendations.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {recommendations.map((course, index) => (
                  <div key={String(course._id || index)} className="hover:-translate-y-2 transition-transform duration-300">
                    <CourseCard course={course} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-10 border-4 border-[#1D1616] border-dashed text-center">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">NO_SUITABLE_INTELLIGENCE_MATCHED</p>
              </div>
            )}
          </div>
        )}

        {/* ✅ Normal Course List */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-10 border-l-8 border-[#D84040] pl-6">
            <div>
              <h2 className="text-3xl font-black uppercase italic text-[#1D1616]">
                {userData && !isEducator
                  ? "SYSTEM_REGISTRY"
                  : "HECADEMY_ARCHIVE"}
              </h2>
              <p className="text-[10px] font-black uppercase opacity-40 tracking-widest mt-1">TOTAL_RECORDS: {filteredCourse.length}</p>
            </div>
            <div className="hidden md:flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-1.5 h-6 bg-[#1D1616]/10"></div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredCourse.map((course, index) => (
              <div key={index} className="hover:-translate-y-2 transition-transform duration-300">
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
