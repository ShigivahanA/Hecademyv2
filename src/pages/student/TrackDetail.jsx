import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import { learningTracks } from "../../assets/assets";
import Footer from "../../components/student/Footer";
import Loading from "../../components/student/Loading";
import { Line } from "rc-progress";
import { ArrowLeft } from "lucide-react";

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
    <div className="bg-[#F5F5F7] min-h-screen">
      <div className="relative z-10 max-w-7xl mx-auto pt-20 px-4 md:px-12 lg:px-24 pb-20">

        {/* === Header Navigation === */}
        <div className="flex items-center justify-between mb-12 border-b-2 border-[#1D1616]/5 pb-6">
          <button
            onClick={() => navigate("/tracks")}
            className="group flex items-center gap-3 px-4 py-2 bg-white border-2 border-[#1D1616] text-[10px] font-black uppercase tracking-widest transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#D84040]"
          >
            <ArrowLeft className="w-3 h-3" /> RETURN_TO_MAP
          </button>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#1D1616]/40">ARCHIVE_DETAILS // TRACK_{id.toUpperCase()}</span>
            <div className="w-2 h-2 bg-[#D84040]"></div>
          </div>
        </div>

        {/* === Master Header HUD === */}
        <div className="bg-white border-4 border-[#1D1616] mb-20 shadow-[12px_12px_0_0_rgba(216,64,64,0.05)] relative overflow-hidden">
          {/* Top Industrial Bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-[#D84040]"></div>

          <div className="p-8 md:p-12 flex flex-col lg:flex-row gap-12 items-start lg:items-center">
            <div className="flex flex-col gap-6 flex-grow">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 md:w-28 md:h-28 flex items-center justify-center bg-[#1D1616] text-5xl md:text-7xl shadow-[8px_8px_0_0_#D84040]">
                  {track.icon}
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#D84040] mb-2">STATION_PROTOCOL_ACTIVE</span>
                  <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-[#1D1616] leading-none">
                    {track.title}
                  </h1>
                </div>
              </div>
              <p className="font-bold text-gray-500 uppercase text-xs md:text-sm leading-relaxed max-w-4xl border-l-4 border-[#1D1616]/10 pl-6">
                {track.description}
              </p>
            </div>

            {/* Progress HUD Widget */}
            <div className="w-full lg:w-80 flex flex-col gap-6 bg-[#1D1616] p-8 text-white shadow-[8px_8px_0_0_#D84040]">
              <div className="flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-[9px] font-black uppercase tracking-widest opacity-40">SYNC_PROGRESS</span>
                  <span className="text-4xl font-black italic">{progress}%</span>
                </div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className={`w-1 h-4 ${i < (progress / 20) ? 'bg-[#D84040]' : 'bg-white/10'}`}></div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase opacity-60 px-1">
                  <span>Integrity</span>
                  <span>Verified</span>
                </div>
                <Line
                  percent={progress}
                  strokeWidth="4"
                  strokeColor="#D84040"
                  trailColor="rgba(255,255,255,0.05)"
                  strokeLinecap="square"
                />
              </div>

              <div className="flex flex-col gap-2 border-t border-white/10 pt-4 mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-black uppercase opacity-40">MODULES_DETECTED</span>
                  <span className="text-[10px] font-black">{courses.length} UNITS</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-black uppercase opacity-40">CLEARANCE_LEVEL</span>
                  <span className="text-[10px] font-black text-[#D84040] uppercase">{courses.length ? courses[0].difficulty : "UNSET"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* === Learning Path Timeline === */}
        <div className="relative">
          <div className="flex items-center gap-4 mb-20">
            <h2 className="text-2xl md:text-4xl font-black uppercase italic text-[#1D1616]">
              LEARNING_<span className="text-[#D84040]">TIMELINE</span>
            </h2>
            <div className="h-0.5 flex-grow bg-[#1D1616]/10"></div>
            <span className="text-[10px] font-black uppercase tracking-widest opacity-20 hidden md:block">0X8E1616_PATH_MAP</span>
          </div>

          <div className="relative flex flex-col items-center">
            {/* Center Connection Spine */}
            <div className="absolute left-[30px] md:left-1/2 top-0 h-full w-1 md:w-2 bg-[#1D1616]/5 -translate-x-1/2 overflow-hidden hidden md:block">
              <div className="w-full h-full" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #D84040 0%, #D84040 10%, transparent 10%, transparent 20%)', backgroundSize: '100% 40px' }}></div>
            </div>

            {courses.map((course, index) => (
              <div
                key={course._id}
                className={`relative w-full flex items-center mb-24 md:mb-32 ${index % 2 === 0 ? "flex-row" : "md:flex-row-reverse flex-row"
                  }`}
              >
                {/* Step Connector Label (Desktop) */}
                <div className="hidden md:flex w-5/12 flex-col gap-2">
                  <div className={`flex flex-col ${index % 2 === 0 ? "items-end pr-12" : "items-start pl-12"}`}>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-30">STATION_SEQUENCE</span>
                    <span className="text-5xl font-black italic text-[#1D1616]/5">0{index + 1}</span>
                  </div>
                </div>

                {/* Node Indicator */}
                <div className="relative z-10 w-16 h-16 shrink-0 flex items-center justify-center">
                  <div className="absolute inset-0 bg-white border-4 border-[#1D1616] group-hover:rotate-45 transition-transform duration-500"></div>
                  <span className="relative z-20 text-xs font-black text-[#1D1616]">0{index + 1}</span>
                </div>

                {/* Card Container */}
                <div className={`flex-grow md:w-5/12 flex flex-col gap-4 ${index % 2 === 0 ? "md:pl-16 pl-6" : "md:pr-16 pl-6"}`}>
                  <div className="p-1 px-3 bg-[#D84040] text-white text-[9px] font-black uppercase self-start italic tracking-widest">
                    READY_FOR_DEPLOYMENT
                  </div>
                  <SimpleCourseCard course={course} index={index} />
                </div>
              </div>
            ))}

            {/* End Point */}
            <div className="w-20 h-20 flex flex-col items-center justify-center border-4 border-[#1D1616] border-dashed bg-white">
              <span className="text-[10px] font-black uppercase text-[#1D1616] opacity-40">TERMINAL</span>
              <div className="w-2 h-2 bg-[#D84040] mt-1 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

// ✅ Minimal inline course card for this page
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
      className="group bg-white relative border-4 border-[#1D1616] overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[12px_12px_0_0_rgba(29,22,22,0.05)]"
    >
      <div className="h-48 overflow-hidden bg-gray-100">
        <img
          src={course.courseThumbnail}
          alt={course.courseTitle}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
        />
        {isEnrolled && (
          <div className="absolute top-4 right-4 bg-[#D84040] text-white text-[9px] font-black uppercase px-3 py-1 tracking-widest shadow-[4px_4px_0_0_#1D1616]">
            SYNCHRONIZED
          </div>
        )}
      </div>

      <div className="p-6 bg-white flex flex-col gap-4 border-t-2 border-[#1D1616]/5">
        <div className="flex justify-between items-center">
          <span className="text-[9px] font-black uppercase opacity-40">MODULE_ID: 0X_HC_{index + 1}</span>
          <span className="text-[9px] font-black uppercase text-[#D84040]">{course.difficulty}</span>
        </div>
        <h3 className="text-xl md:text-2xl font-black uppercase italic text-[#1D1616] leading-none tracking-tighter transition-colors group-hover:text-[#D84040]">
          {course.courseTitle}
        </h3>
        <div className="flex gap-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-4 h-1 bg-[#1D1616]/10 group-hover:bg-[#D84040]/20 transition-colors"></div>
          ))}
        </div>
      </div>

      {/* Industrial Accents */}
      <div className="absolute bottom-1 right-2 w-6 h-px bg-[#1D1616]/10"></div>
      <div className="absolute bottom-2 right-1 w-px h-6 bg-[#1D1616]/10"></div>
    </div>
  );
};

export default TrackDetail;
