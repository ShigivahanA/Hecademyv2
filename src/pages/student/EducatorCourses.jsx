import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import CourseCard from "../../components/student/CourseCard";
import { toast } from "../../context/ToastContext";
import Loading from "../../components/student/Loading";
import { assets } from "../../assets/assets";
import Footer from "../../components/student/Footer";
import Navbar from "../../components/student/Navbar";
import {
  Users,
  BookOpen,
  Star,
  ArrowLeft,
  ChevronRight,
  LayoutGrid,
  Filter,
  Award,
  ShieldCheck,
  CheckCircle,
  Clock
} from "lucide-react";
import { motion } from "framer-motion";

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
      toast.error("Failed to load instructor profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEducatorData();
    window.scrollTo(0, 0);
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
    <div className="bg-[#B0E0E6]/10 min-h-screen flex flex-col selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">
      <Navbar />
      <div className="flex-grow lg:px-36 md:px-20 px-6 py-16 lg:py-24">

        {/* 🏷️ Navigation & Breadcrumbs */}
        <div className="flex items-center gap-4 mb-16 text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 hover:text-[#4B87F8] transition-colors"
          >
            <ArrowLeft size={14} /> Back
          </button>
          <div className="w-1.5 h-1.5 rounded-full bg-[#4B87F8]/20"></div>
          <span className="text-[#4B87F8] italic">Instructor Profile</span>
        </div>

        {/* 🏟️ INSTRUCTOR SHOWCASE HERO */}
        {educator && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[3.5rem] border-[6px] border-[#4B87F8]/5 shadow-2xl p-8 md:p-16 mb-24 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-1/3 h-full bg-[#4B87F8]/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#4B87F8]/5 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 relative z-10">
              {/* Photo Capsule */}
              <div className="relative shrink-0">
                <div className="w-32 h-32 md:w-56 md:h-56 rounded-[3rem] border-8 border-white shadow-2xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000">
                  <img src={educator.imageUrl || assets.profile_icon} className="w-full h-full object-cover" alt="" />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-6 py-2 bg-[#4B87F8] text-white text-[10px] font-black uppercase tracking-[0.3em] italic rounded-xl border-2 border-white shadow-xl">
                  <CheckCircle size={12} /> Verified
                </div>
              </div>

              {/* Bio Details */}
              <div className="flex-grow text-center lg:text-left space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-center lg:justify-start gap-4">
                    <div className="w-12 h-1 bg-[#FFD700] rounded-full"></div>
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#4B87F8] italic">Expert Professional</span>
                  </div>
                  <h1 className="text-4xl md:text-7xl font-black uppercase italic text-[#1D1616] tracking-tighter leading-none mb-4">
                    {educator.name}
                  </h1>
                  <p className="text-lg md:text-xl font-bold text-[#1D1616]/40 uppercase tracking-widest leading-relaxed italic max-w-2xl">
                    Dedicated expert in high-impact professional training and strategic knowledge management.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center lg:justify-start gap-10 border-t-2 border-[#4B87F8]/5 pt-8">
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-black uppercase text-[#4B87F8]/40 tracking-widest italic">Total Courses</span>
                    <span className="text-3xl font-black italic text-[#1D1616] tracking-tight">{courses.length}</span>
                  </div>
                  <div className="w-px h-12 bg-[#4B87F8]/10 hidden sm:block"></div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-black uppercase text-[#4B87F8]/40 tracking-widest italic">Teaching Hours</span>
                    <span className="text-3xl font-black italic text-[#1D1616] tracking-tight">1.2K+</span>
                  </div>
                  <div className="w-px h-12 bg-[#4B87F8]/10 hidden sm:block"></div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-black uppercase text-[#4B87F8]/40 tracking-widest italic">Archive ID</span>
                    <span className="text-3xl font-black italic text-[#1D1616] tracking-tight truncate max-w-[150px]">EDU_{id.slice(-4).toUpperCase()}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 🏛️ CATALOG CONTROLS */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 mb-16 px-4">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <LayoutGrid size={24} className="text-[#4B87F8]" />
              <h2 className="text-3xl font-black uppercase italic text-[#1D1616] tracking-tighter">Instructor Catalog</h2>
            </div>
            <p className="text-[10px] font-black uppercase text-[#4B87F8]/40 tracking-[0.4em] italic">Browsing certified course nodes from this specialist</p>
          </div>

          {/* Filter Matrix */}
          <div className="w-full lg:w-80 group">
            <div className="flex flex-col gap-3">
              <span className="text-[9px] font-black uppercase tracking-widest text-[#4B87F8]/40 ml-2 italic">Refine View</span>
              <div className="relative">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="w-full appearance-none bg-white border-[4px] border-[#4B87F8]/10 px-8 py-5 rounded-3xl font-black uppercase tracking-widest text-[10px] text-[#1D1616] outline-none group-hover:border-[#4B87F8] transition-all cursor-pointer shadow-sm"
                >
                  <option value="ratingHigh">Highest Rated</option>
                  <option value="ratingLow">Lowest Rated</option>
                  <option value="mostEnrolled">Popularity</option>
                  <option value="leastEnrolled">Newest</option>
                </select>
                <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-[#4B87F8] group-hover:rotate-180 transition-transform duration-500">
                  <Filter size={16} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 📦 COURSE GRID SYSTEM */}
        {sortedCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
            {sortedCourses.map((course, idx) => (
              <motion.div
                key={course._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-32 border-4 border-[#4B87F8]/10 border-dashed rounded-[4rem] text-center bg-white/40">
            <div className="mb-6 flex justify-center">
              <BookOpen size={48} className="text-[#4B87F8]/20" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[#4B87F8]/40 italic">No courses currently live in this repository</p>
          </div>
        )}

        {/* 🛡️ SECURITY DECAL */}
        <div className="mt-40 pt-10 border-t-4 border-[#4B87F8]/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex gap-4">
            {[ShieldCheck, Award, CheckCircle].map((Icon, i) => (
              <div key={i} className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#4B87F8]/20 border border-[#4B87F8]/5">
                <Icon size={20} />
              </div>
            ))}
          </div>
          <div className="text-[8px] font-black uppercase tracking-[1em] text-[#4B87F8]/20 italic">
            Certification_ID: 0x92b_edu_sync
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default EducatorCourses;
