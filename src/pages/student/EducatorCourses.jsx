import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import CourseCard from "../../components/student/CourseCard";
import { toast } from "../../context/ToastContext";
import Loading from "../../components/student/Loading";
import { assets } from "../../assets/assets";
import Navbar from "../../components/student/Navbar";
import Footer from "../../components/student/Footer";

const EducatorCourses = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { backendUrl } = useContext(AppContext);
  const [educator, setEducator] = useState(null);
  const [courses, setCourses] = useState([]);
  const [sortOption, setSortOption] = useState("ratingHigh");
  const [loading, setLoading] = useState(true);

  // Fetch Educator + Courses
  const fetchEducatorData = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/educator/${id}/courses`);
      if (data.success) {
        setEducator(data.educator);
        setCourses(data.courses);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error("COMMUNICATION_FAULT: Failed to load dossier");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEducatorData();
  }, [id]);

  // Sorting logic
  const sortCourses = (option, courseList) => {
    switch (option) {
      case "ratingHigh":
        return [...courseList].sort((a, b) => b.courseRatings.length - a.courseRatings.length);
      case "ratingLow":
        return [...courseList].sort((a, b) => a.courseRatings.length - b.courseRatings.length);
      case "mostEnrolled":
        return [...courseList].sort((a, b) => b.enrolledStudents.length - a.enrolledStudents.length);
      case "leastEnrolled":
        return [...courseList].sort((a, b) => a.enrolledStudents.length - b.enrolledStudents.length);
      default:
        return courseList;
    }
  };

  const sortedCourses = sortCourses(sortOption, courses);

  if (loading) return <Loading />;

  return (
    <div className="bg-[#F5F5F7]">
      <Navbar />
      <div className="min-h-screen relative lg:px-36 md:px-20 px-4 py-20 text-left">

        {/* Environment Header */}
        <div className="flex flex-col gap-2 mb-16 border-b-4 border-[#1D1616] pb-10">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[#D84040]"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#1D1616]/40">PERSONNEL_DOSSIER // INSTRUCTOR_LOG</span>
          </div>
          <h1 className="text-3xl md:text-7xl font-black uppercase italic tracking-tighter text-[#1D1616] leading-none">
            EDUCATOR_<span className="text-[#D84040]">ARCHIVE</span>
          </h1>
          <div className="flex items-center gap-2 mt-4">
            <span onClick={() => navigate("/")} className="text-[10px] font-black uppercase text-[#D84040] cursor-pointer hover:underline">ROOT_DIR</span>
            <span className="text-[10px] font-black opacity-20">/</span>
            <span className="text-[10px] font-black uppercase opacity-60">FACULTY_INDEX</span>
          </div>
        </div>

        {/* Educator Info HUD */}
        {educator && (
          <div className="bg-white border-4 border-[#1D1616] p-6 md:p-12 mb-20 shadow-[12px_12px_0_0_rgba(216,64,64,0.05)] relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#D84040]"></div>
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#1D1616] opacity-[0.02] rotate-12 group-hover:rotate-45 transition-transform duration-700 pointer-events-none"></div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10 relative z-10">
              <div className="relative">
                <img
                  src={educator.imageUrl || assets.profile_icon}
                  alt={educator.name}
                  className="w-24 h-24 md:w-40 md:h-40 border-4 border-[#1D1616] object-cover shadow-[6px_6px_0_0_#D84040] md:shadow-[8px_8px_0_0_#D84040] grayscale hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute -bottom-2 -right-2 px-2 py-0.5 bg-[#1D1616] text-white text-[7px] md:text-[8px] font-black uppercase tracking-widest italic">
                  LEVEL_SENIOR
                </div>
              </div>

              <div className="flex-grow text-center md:text-left space-y-4 max-w-full overflow-hidden">
                <div className="inline-block px-3 py-1 bg-[#D84040] text-white text-[8px] md:text-[9px] font-black uppercase tracking-widest mb-1 md:mb-2">
                  STAFF_IDENTIFIER: 0X8E1616
                </div>
                <h2 className="text-3xl md:text-5xl font-black uppercase italic text-[#1D1616] tracking-tighter leading-none">
                  {educator.name}
                </h2>
                <p className="text-gray-500 font-bold uppercase text-[9px] md:text-xs tracking-widest border-l-4 border-[#1D1616]/10 pl-4 truncate">
                  PRIMARY_UPLINK: <span className="text-[#1D1616]">{educator.email}</span>
                </p>
                <div className="flex gap-4 pt-4 justify-center md:justify-start">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black uppercase opacity-40">COURSES_DEP</span>
                    <span className="text-xl font-black italic">{courses.length}</span>
                  </div>
                  <div className="w-px h-8 bg-[#1D1616]/10 hidden md:block"></div>
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black uppercase opacity-40">STUDENT_REACH</span>
                    <span className="text-xl font-black italic">GLOBAL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Header + Sort Filter */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 md:gap-8 mb-12 border-l-8 border-[#D84040] pl-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-black uppercase italic text-[#1D1616]">
              CURRICULUM_CATALOG
            </h3>
            <p className="text-[10px] font-black uppercase opacity-40 tracking-widest mt-1">AVAILABLE_RECORDS: {courses.length}</p>
          </div>

          {/* Sort Protocol */}
          <div className="flex flex-col gap-2 w-full lg:w-72">
            <span className="text-[9px] font-black uppercase tracking-widest lg:text-right opacity-40">FILTER_PROTOCOL</span>
            <div className="relative">
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="w-full appearance-none bg-white border-4 border-[#1D1616] px-6 py-3 font-black uppercase tracking-widest text-[10px] outline-none hover:shadow-[4px_4px_0_0_#D84040] transition-all cursor-pointer"
              >
                <option value="ratingHigh">Rating: High → Low</option>
                <option value="ratingLow">Rating: Low → High</option>
                <option value="mostEnrolled">Most Enrolled</option>
                <option value="leastEnrolled">Least Enrolled</option>
              </select>
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-[#1D1616]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Course Grid Overlay */}
        {sortedCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {sortedCourses.map((course) => (
              <div key={course._id} className="hover:-translate-y-2 transition-transform duration-300">
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        ) : (
          <div className="p-20 border-4 border-[#1D1616] border-dashed text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">NO_ARCHIVES_FOUND_FOR_UNIT</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default EducatorCourses;

