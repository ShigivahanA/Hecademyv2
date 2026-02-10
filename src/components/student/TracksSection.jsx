import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { learningTracks } from "../../assets/assets";
import { Link } from "react-router-dom";

const TracksSection = () => {
  const { allCourses } = useContext(AppContext);
  const [trackCourses, setTrackCourses] = useState({});

  useEffect(() => {
    if (allCourses.length) {
      const grouped = {};
      learningTracks.forEach((track) => {
        const matched = allCourses.filter((course) =>
          course.tags?.some((tag) => {
            const normalizedTag = tag.toLowerCase().replace(/[^a-z0-9]/g, "");
            return track.tags.some((t) => {
              const normalizedTrack = t.toLowerCase().replace(/[^a-z0-9]/g, "");
              return (
                normalizedTag.includes(normalizedTrack) ||
                normalizedTrack.includes(normalizedTag)
              );
            });
          })
        );
        grouped[track.id] = matched;
      });
      setTrackCourses(grouped);
    }
  }, [allCourses]);

  return (
    <div className="py-24 md:py-40 w-full px-6 md:px-16 lg:px-24 flex flex-col items-center bg-[#B0E0E6] border-y-4 border-[#4B87F8]/5">

      {/* Header Module */}
      <div className="max-w-4xl text-center mb-20 md:mb-32">
        <div className="flex justify-center items-center gap-4 mb-8">
          <div className="w-12 h-[2px] bg-[#4B87F8]"></div>
          <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.5em] text-[#4B87F8] italic">
            Career Pathways
          </span>
          <div className="w-12 h-[2px] bg-[#4B87F8]"></div>
        </div>
        <h2 className="text-4xl md:text-7xl font-black uppercase italic leading-[0.9] mb-8 text-[#4B87F8] tracking-tighter">
          Accelerated <br />
          <span className="relative inline-block px-2">
            Career Growth
            <div className="absolute inset-0 bg-[#FFD700] -z-10 -rotate-1 shadow-[8px_8px_0_0_#4B87F808]"></div>
          </span>
        </h2>
        <p className="text-sm md:text-xl font-bold uppercase tracking-tight max-w-2xl mx-auto text-[#4B87F8]/60 leading-relaxed italic">
          Curated learning paths designed to fast-track your professional success. <br /> Follow a proven roadmap to master your field.
        </p>
      </div>

      {/* Tracks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 w-full mb-24 max-w-7xl">
        {learningTracks.slice(0, 3).map((track, idx) => {
          const courses = trackCourses[track.id] || [];
          if (!courses.length) return null;

          return (
            <div
              key={track.id}
              className="group relative flex flex-col transition-all duration-500 hover:-translate-y-4 cursor-pointer"
            >
              {/* Card Label */}
              <div className="absolute -top-[20px] left-6 px-5 py-1.5 bg-[#4B87F8] text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-t-xl z-20 group-hover:bg-[#FFD700] group-hover:text-[#4B87F8] transition-colors">
                Track 0{idx + 1}
              </div>

              {/* Card Body */}
              <div className="relative flex flex-col p-10 bg-white border-[3px] border-[#4B87F8]/5 rounded-[2.5rem] shadow-[10px_10px_0_0_#4B87F805] hover:shadow-[15px_15px_0_0_#FFD70008] hover:border-[#4B87F8]/20 transition-all duration-500 overflow-hidden">

                {/* Visual Status */}
                <div className="absolute right-0 top-0 w-2 h-full bg-[#B0E0E6]/20 group-hover:bg-[#FFD700] transition-colors"></div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-10">
                    <div className="w-16 h-16 flex items-center justify-center bg-[#B0E0E6]/10 rounded-2xl border-2 border-[#4B87F8]/10 group-hover:bg-[#4B87F8] group-hover:text-white transition-all transform group-hover:scale-110 shadow-sm">
                      <span className="text-3xl">{track.icon}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/30 mb-1">Pass Rate</span>
                      <span className="text-xl font-black italic text-[#4B87F8]">9{idx + 2}%</span>
                    </div>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter mb-5 text-[#4B87F8] leading-tight">
                    {track.title}
                  </h3>

                  <p className="font-bold text-[#4B87F8]/60 text-[13px] md:text-sm leading-relaxed mb-10 flex-grow line-clamp-3 italic">
                    {track.description}
                  </p>

                  {/* Tracking visual */}
                  <div className="mb-12 w-full bg-[#B0E0E6]/10 h-3 rounded-full overflow-hidden p-[2px] border border-[#4B87F8]/5">
                    <div className="h-full bg-gradient-to-r from-[#4B87F8] to-[#B0E0E6] w-1/3 group-hover:w-[75%] transition-all duration-1000 ease-out rounded-full shadow-sm"></div>
                  </div>

                  <div className="pt-8 border-t-2 border-[#4B87F8]/5 flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black uppercase tracking-widest text-[#4B87F8]/30">Learning Steps</span>
                      <span className="text-sm font-black text-[#4B87F8] italic">
                        {courses.length} Specializations
                      </span>
                    </div>
                    <Link
                      to={`/tracks/${track.id}`}
                      className="w-14 h-14 bg-[#4B87F8] text-white rounded-2xl flex items-center justify-center group/btn hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all duration-300 shadow-xl shadow-black/5 hover:shadow-[#4B87F8]/20"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Footer */}
      <div className="flex flex-col items-center gap-8">
        <Link
          to="/tracks"
          className="group relative px-16 py-6 font-black uppercase tracking-[0.3em] text-sm transition-all duration-300 hover:shadow-none bg-[#4B87F8] text-white rounded-[2rem] shadow-[12px_12px_0_0_#FFD700]"
        >
          <span className="relative z-10">Explore All Tracks</span>
        </Link>
        <span className="text-[10px] font-black text-[#4B87F8]/30 uppercase tracking-[0.5em] italic">Start Your Success Journey // v.2026</span>
      </div>
    </div>
  );
};

export default TracksSection;
