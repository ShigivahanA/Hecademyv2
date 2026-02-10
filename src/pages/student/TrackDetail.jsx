import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import { learningTracks } from "../../assets/assets";
import Footer from "../../components/student/Footer";
import Loading from "../../components/student/Loading";
import { Line } from "rc-progress";
import { ArrowLeft, Flag, Cpu, Zap, Activity, ShieldCheck, ChevronRight, Layers } from "lucide-react";

const TrackDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { allCourses, userData, loadingUser } = useContext(AppContext);

  const [track, setTrack] = useState(null);
  const [courses, setCourses] = useState([]);
  const [progress, setProgress] = useState(0);
  const [pageLoading, setPageLoading] = useState(true);

  // 🧭 Page intro loader
  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setPageLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // 🎯 Match & order courses
  useEffect(() => {
    const selectedTrack = learningTracks.find((t) => t.id === id);
    if (selectedTrack) {
      setTrack(selectedTrack);

      // Strict tag match
      const matched = allCourses.filter(
        (course) =>
          Array.isArray(course.tags) &&
          course.tags.some((tag) =>
            selectedTrack.tags
              .map((t) => t.toLowerCase().trim().replace(/[^a-z0-9+]/g, ""))
              .includes(tag.toLowerCase().trim().replace(/[^a-z0-9+]/g, ""))
          )
      );

      // Difficulty order
      const ordered = matched.sort((a, b) => {
        const order = ["beginner", "intermediate", "advanced"];
        return order.indexOf(a.difficulty) - order.indexOf(b.difficulty);
      });

      setCourses(ordered);

      // Progress calc
      if (userData?.enrolledCourses?.length) {
        const enrolled = matched.filter((c) =>
          userData.enrolledCourses.includes(c._id)
        ).length;
        setProgress(Math.round((enrolled / matched.length) * 100));
      }
    }
  }, [id, allCourses, userData]);

  if (loadingUser || pageLoading || !track) return <Loading />;

  return (
    <div className="bg-white min-h-screen selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">
      <div className="relative z-10 max-w-7xl mx-auto pt-24 px-6 md:px-12 lg:px-24 pb-32">

        {/* === Header Navigation Environment === */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 border-b-4 border-[#4B87F8]/5 pb-8">
          <button
            onClick={() => navigate("/tracks")}
            className="group flex items-center gap-4 px-8 py-4 bg-white border-2 border-[#4B87F8]/10 text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:bg-[#4B87F8] hover:text-white hover:-translate-y-1 hover:shadow-[10px_10px_0_0_#B0E0E6]/10 rounded-2xl italic"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Courses
          </button>
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/30 italic">Course Path - Stage {id.toUpperCase()}</span>
            <div className="w-3 h-3 rounded-full bg-[#FFD700] shadow-[0_0_8px_#FFD700]"></div>
          </div>
        </div>

        {/* === Master Intelligence Hub (HUD) === */}
        <div className="bg-white border-4 border-[#4B87F8]/10 mb-24 rounded-[4rem] shadow-[25px_25px_0_0_#4B87F803] relative overflow-hidden group hover:border-[#4B87F8] transition-all duration-700">
          <div className="absolute top-0 left-0 w-full h-2 bg-[#4B87F8]"></div>

          <div className="p-10 md:p-16 flex flex-col lg:flex-row gap-16 items-start lg:items-center">
            <div className="flex flex-col gap-8 flex-grow">
              <div className="flex items-center gap-10">
                <div className="w-24 h-24 md:w-36 md:h-36 flex items-center justify-center bg-[#B0E0E6]/10 border-4 border-[#4B87F8]/5 rounded-[3.5rem] text-6xl md:text-8xl shadow-xl group-hover:scale-110 transition-transform duration-700">
                  {track.icon}
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#4B87F8] italic">Active Path</span>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  </div>
                  <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-[#4B87F8] leading-[0.85]">
                    {track.title}
                  </h1>
                </div>
              </div>
              <p className="font-bold text-[#4B87F8]/40 uppercase text-xs md:text-sm leading-relaxed max-w-4xl border-l-4 border-[#FFD700] pl-8 italic tracking-tight">
                {track.description}
              </p>
            </div>

            {/* Progress Intelligence Widget */}
            <div className="w-full lg:w-96 flex flex-col gap-8 bg-[#4B87F8] p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Cpu size={120} />
              </div>

              <div className="flex justify-between items-end relative z-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/60">Your Progress</span>
                  <span className="text-5xl font-black italic tracking-tighter text-[#FFD700]">{progress}%</span>
                </div>
                <div className="flex gap-2 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className={`w-1.5 h-6 rounded-full ${i < (progress / 20) ? 'bg-[#FFD700] shadow-[0_0_10px_#FFD700]' : 'bg-white/10'}`}></div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 relative z-10">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest opacity-40 italic accent-white">
                  <span>Status</span>
                  <span>Verified</span>
                </div>
                <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden p-[2px] border border-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-white to-[#FFD700] rounded-full transition-all duration-1000"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t-2 border-white/5 pt-6 mt-4 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#B0E0E6]">Course Modules</span>
                  <span className="text-[11px] font-black italic uppercase text-white">{courses.length} Stages</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#B0E0E6]">Difficulty Level</span>
                  <span className="text-[11px] font-black italic uppercase text-[#FFD700]">{courses.length ? courses[0].difficulty : "Loading"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* === Mastery Sequence Timeline === */}
        <div className="relative">
          <div className="flex items-center gap-8 mb-24">
            <h2 className="text-3xl md:text-5xl font-black uppercase italic text-[#4B87F8] tracking-tighter">
              COURSE <span className="text-[#FFD700]">SEQUENCE</span>
            </h2>
            <div className="h-1 flex-grow bg-gradient-to-r from-[#4B87F8]/10 to-transparent rounded-full"></div>
            <div className="hidden md:flex gap-1">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-2 h-8 bg-[#4B87F8]/5 rounded-full" style={{ opacity: 1 - (i * 0.15) }}></div>
              ))}
            </div>
          </div>

          <div className="relative flex flex-col items-center">
            {/* Center Intelligence Spine */}
            <div className="absolute left-[30px] md:left-1/2 top-0 h-full w-2 bg-[#B0E0E6]/20 -translate-x-1/2 overflow-hidden rounded-full hidden md:block">
              <div className="w-full h-full opacity-40" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #4B87F8 0%, #4B87F8 10px, transparent 10px, transparent 40px)', backgroundSize: '100% 40px' }}></div>
            </div>

            {courses.map((course, index) => (
              <div
                key={course._id}
                className={`relative w-full flex items-center mb-24 md:mb-40 group/seq ${index % 2 === 0 ? "flex-row" : "md:flex-row-reverse flex-row"
                  }`}
              >
                {/* Module Step Indicator (Desktop) */}
                <div className="hidden md:flex md:w-5/12 flex-col gap-4">
                  <div className={`flex flex-col gap-1 ${index % 2 === 0 ? "items-end pr-16" : "items-start pl-16"}`}>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/40 italic">Module Node</span>
                    <span className="text-8xl font-black italic text-[#4B87F8]/5 leading-none transition-colors group-hover/seq:text-[#4B87F8]/10">0{index + 1}</span>
                  </div>
                </div>

                {/* Central Nodal Hub */}
                <div className="relative z-10 w-20 h-20 shrink-0 flex items-center justify-center">
                  <div className="absolute inset-0 bg-white border-4 border-[#4B87F8]/20 group-hover/seq:border-[#4B87F8] group-hover/seq:rotate-[135deg] transition-all duration-700 shadow-xl rounded-2xl"></div>
                  <div className="relative z-20 text-lg font-black italic text-[#4B87F8] group-hover/seq:text-[#FFD700] transition-colors">0{index + 1}</div>

                  {/* Decorative Scan Lines */}
                  <div className="absolute -top-10 left-1/2 w-[1px] h-10 bg-[#4B87F8]/20 hidden md:block"></div>
                </div>

                {/* Module Logic Card Container */}
                <div className={`flex-grow md:w-5/12 flex flex-col gap-6 ${index % 2 === 0 ? "md:pl-20 pl-10" : "md:pr-20 pl-10"}`}>
                  <div className="flex items-center gap-4">
                    <div className="px-5 py-2 bg-[#4B87F8] text-white text-[9px] font-black uppercase self-start italic tracking-[0.3em] rounded-xl shadow-lg border-2 border-[#4B87F8] group-hover/seq:bg-[#FFD700] group-hover/seq:border-[#FFD700] group-hover/seq:text-[#4B87F8] transition-all">
                      Start
                    </div>
                    <div className="h-[2px] w-8 bg-[#4B87F8]/10 rounded-full"></div>
                  </div>
                  <SimpleCourseCard course={course} index={index} />
                </div>
              </div>
            ))}

            {/* Achievement Endpoint */}
            <div className="w-32 h-32 flex flex-col items-center justify-center border-4 border-[#4B87F8]/20 border-dashed bg-[#B0E0E6]/5 rounded-[3rem] shadow-inner mt-16 scale-110">
              <div className="w-12 h-12 rounded-2xl bg-[#4B87F8]/10 flex items-center justify-center text-[#4B87F8] mb-3 border-2 border-[#4B87F8]/10">
                <Flag size={20} />
              </div>
              <span className="text-[10px] font-black uppercase text-[#4B87F8]/40 tracking-[0.3em] italic">Sequence End</span>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

const SimpleCourseCard = ({ course, index }) => {
  const navigate = useNavigate();
  const { enrolledCourses } = useContext(AppContext);
  const getCourseId = (id) => {
    if (!id) return ''
    if (typeof id === 'string') return id
    if (id.$oid) return id.$oid
    if (id.toString) return id.toString()
    if (id.buffer && id.buffer.data) return String(id.buffer.data.join(''))
    return String(id)
  }
  const courseId = getCourseId(course._id)

  const isEnrolled = enrolledCourses?.some(
    (enrolled) => getCourseId(enrolled._id) === courseId
  )

  return (
    <div
      onClick={() => {
        scrollTo(0, 0);
        navigate(`/course/${course._id}`);
      }}
      className="group/card bg-white relative border-4 border-[#4B87F8]/5 overflow-hidden cursor-pointer transition-all duration-700 hover:-translate-y-4 hover:shadow-[30px_30px_60px_rgba(75,135,248,0.08)] hover:border-[#4B87F8] rounded-[3rem]"
    >
      <div className="h-64 overflow-hidden bg-gray-50 relative">
        <img
          src={course.courseThumbnail}
          alt={course.courseTitle}
          className="w-full h-full object-cover transition-all duration-[1500ms] group-hover/card:scale-110 grayscale group-hover/card:grayscale-0 opacity-80 group-hover/card:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#4B87F8]/40 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity"></div>
        {isEnrolled && (
          <div className="absolute top-6 right-6 bg-[#FFD700] text-[#4B87F8] text-[9px] font-black uppercase px-6 py-2 tracking-[0.2em] shadow-xl rounded-xl italic border-2 border-white/50 backdrop-blur-sm">
            Enrolled
          </div>
        )}
      </div>

      <div className="p-10 bg-white flex flex-col gap-6 border-t-4 border-[#4B87F8]/5">
        <div className="flex justify-between items-center group-hover/card:translate-x-2 transition-transform">
          <div className="flex items-center gap-3">
            <div className="w-8 h-[2px] bg-[#4B87F8]/20"></div>
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#4B87F8]/30">Module: {index + 1}</span>
          </div>
          <span className="text-[10px] font-black uppercase text-[#4B87F8] italic px-3 py-1 bg-[#B0E0E6]/10 rounded-lg">{course.difficulty}</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-black uppercase italic text-[#4B87F8] leading-[0.9] tracking-tighter transition-all group-hover/card:text-[#FFD700] group-hover/card:translate-x-2">
          {course.courseTitle}
        </h3>

        <div className="flex items-center justify-between pt-4 border-t-2 border-[#4B87F8]/5 group-hover/card:translate-x-2 transition-transform">
          <div className="flex gap-1.5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-6 h-2 bg-[#B0E0E6]/20 rounded-full group-hover/card:bg-[#4B87F8]/10 transition-colors"></div>
            ))}
          </div>
          <ChevronRight size={24} className="text-[#4B87F8]/20 group-hover/card:text-[#4B87F8] group-hover/card:translate-x-2 transition-all" />
        </div>
      </div>

      {/* Aesthetic Tech Overlays */}
      <div className="absolute bottom-4 right-8 opacity-0 group-hover/card:opacity-100 transition-opacity pointer-events-none">
        <Layers size={100} className="text-[#4B87F8]/5" />
      </div>
    </div>
  );
};

export default TrackDetail;
