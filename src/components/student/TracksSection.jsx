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
    <div className="py-20 md:py-32 w-full px-4 md:px-16 lg:px-24 flex flex-col items-center border-t border-white/5" style={{ backgroundColor: '#1D1616' }}>

      {/* Header Module */}
      <div className="max-w-4xl text-center mb-16 md:mb-24">
        <div className="flex justify-center items-center gap-3 mb-6">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D84040' }}></div>
          <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em]" style={{ color: 'rgba(238, 238, 238, 0.4)' }}>
            CAREER_MAPPING // PATHWAY_01
          </span>
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D84040' }}></div>
        </div>
        <h2 className="text-3xl md:text-6xl font-black uppercase italic leading-none mb-6" style={{ color: '#EEEEEE' }}>
          Accelerated <br />
          <span className="relative">
            Learning Tracks
            <div className="absolute -inset-x-2 bottom-2 md:bottom-4 h-2 md:h-4 bg-[#D84040] -z-10 -rotate-1 shadow-[4px_4px_0_0_#1D1616]"></div>
          </span>
        </h2>
        <p className="text-sm md:text-lg font-bold uppercase tracking-tight max-w-2xl mx-auto opacity-60 leading-tight" style={{ color: '#EEEEEE' }}>
          End-to-end cognitive architectures designed for professional dominance. <br /> From structural foundations to advanced deployment.
        </p>
      </div>

      {/* Tracks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full mb-20 md:mb-24 px-2">
        {learningTracks.slice(0, 3).map((track, idx) => {
          const courses = trackCourses[track.id] || [];
          if (!courses.length) return null;

          return (
            <div
              key={track.id}
              className="group relative flex flex-col transition-all duration-500 hover:-translate-y-3 cursor-pointer"
            >
              {/* Folder Tab Accessory */}
              <div
                className="absolute -top-[18px] left-0 h-[18px] w-28 transition-all duration-500 group-hover:w-36 overflow-hidden"
                style={{
                  backgroundColor: 'rgba(238, 238, 238, 0.05)',
                  clipPath: 'polygon(0 0, 85% 0, 100% 100%, 0% 100%)',
                  borderTop: '1px solid rgba(238, 238, 238, 0.1)',
                  borderLeft: '1px solid rgba(238, 238, 238, 0.1)'
                }}
              >
                <span className="text-[8px] font-black uppercase tracking-widest pl-3 leading-[18px] opacity-40 group-hover:opacity-100" style={{ color: '#EEEEEE' }}>
                  FILE_NO: 00{idx + 1}
                </span>
              </div>

              {/* Main Card Body */}
              <div
                className="relative flex flex-col p-8 border-2 overflow-hidden transition-all duration-500 group-hover:shadow-[0_20px_40px_rgba(216,64,64,0.1)]"
                style={{
                  backgroundColor: '#1D1616',
                  borderColor: 'rgba(238, 238, 238, 0.1)',
                  backgroundImage: 'radial-gradient(rgba(238, 238, 238, 0.03) 1px, transparent 1px)',
                  backgroundSize: '15px 15px'
                }}
              >
                {/* Side Status Bar */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#EEEEEE]/10 group-hover:bg-[#D84040] transition-colors"></div>

                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#D84040]/0 group-hover:to-[#D84040]/5 transition-all duration-700"></div>

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-14 h-14 flex items-center justify-center border-2 border-dashed transition-all duration-500 group-hover:border-solid group-hover:rotate-[360deg]" style={{ borderColor: '#D84040' }}>
                      <span className="text-3xl filter group-hover:drop-shadow-[0_0_8px_#D84040] transition-all">{track.icon}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[8px] font-black uppercase tracking-widest opacity-30" style={{ color: '#EEEEEE' }}>Path_Integrity</span>
                      <span className="text-sm font-black italic text-[#D84040]">{90 + idx}%</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4 group-hover:translate-x-1 transition-transform" style={{ color: '#EEEEEE' }}>
                    {track.title}
                  </h3>

                  <p className="font-bold opacity-60 text-sm leading-relaxed mb-8 flex-grow line-clamp-3" style={{ color: '#EEEEEE' }}>
                    {track.description}
                  </p>

                  {/* Progress visual */}
                  <div className="mb-10 w-full bg-white/5 h-1 relative overflow-hidden">
                    <div className="absolute left-0 top-0 h-full bg-[#EEEEEE]/20 w-full"></div>
                    <div className="absolute left-0 top-0 h-full bg-[#D84040] w-1/3 group-hover:w-2/3 transition-all duration-1000 ease-out"></div>
                  </div>

                  {/* Track footer */}
                  <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black uppercase tracking-widest opacity-30" style={{ color: '#EEEEEE' }}>CORE_MODULES</span>
                      <span className="text-[12px] font-black uppercase" style={{ color: '#EEEEEE' }}>
                        {courses.length.toString().padStart(2, '0')} ARCHIVES
                      </span>
                    </div>
                    <Link
                      to={`/tracks/${track.id}`}
                      onClick={() => scrollTo(0, 0)}
                      className="group/btn relative px-6 py-2 overflow-hidden border-[2px] text-[10px] font-black uppercase tracking-widest transition-all duration-300 hover:border-[#D84040]"
                      style={{ borderColor: '#EEEEEE', color: '#EEEEEE' }}
                    >
                      <div className="absolute inset-0 bg-[#D84040] -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300"></div>
                      <span className="relative z-10 transition-colors duration-300">DECRYPT_PATH</span>
                    </Link>
                  </div>
                </div>

                {/* Decoration: S/N Glyph */}
                <div className="absolute bottom-2 right-2 text-[7px] font-black opacity-10 group-hover:opacity-40 transition-opacity" style={{ color: '#EEEEEE' }}>
                  S/N: 0xHC_TRK_{track.id.toUpperCase()}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* View All Module */}
      <div className="flex flex-col items-center gap-6">
        <Link
          to="/tracks"
          onClick={() => scrollTo(0, 0)}
          className="group relative px-12 py-4 font-black uppercase tracking-widest text-sm transition-all duration-200 hover:-translate-y-1 hover:-translate-x-1 active:translate-x-0 active:translate-y-0 active:shadow-none"
          style={{
            backgroundColor: 'transparent',
            color: '#EEEEEE',
            border: '2px solid #EEEEEE',
            boxShadow: '6px 6px 0px 0px #D84040',
            transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
          }}
        >
          <span className="relative z-10">Show All Tracks</span>
        </Link>
        <div className="text-[9px] font-black opacity-30 uppercase tracking-[0.5em]" style={{ color: '#EEEEEE' }}>
          SCAN_MAP_V.2
        </div>
      </div>
    </div>
  );
};

export default TracksSection;
