import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import { toast } from "../../context/ToastContext";
import Loading from '../../components/student/Loading';
import {
  BookOpen,
  Users,
  DollarSign,
  Calendar,
  ChevronRight,
  Activity,
  Terminal,
  ShieldCheck,
  Archive
} from 'lucide-react';
import { motion } from 'framer-motion';

const MyCourses = () => {
  const { backendUrl, isEducator, currency, getToken } = useContext(AppContext);
  const [courses, setCourses] = useState(null);

  const fetchEducatorCourses = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get(
        backendUrl + '/api/educator/courses',
        { headers: { Authorization: `Bearer ${token}` } }
      );
      data.success && setCourses(data.courses);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isEducator) {
      fetchEducatorCourses();
    }
  }, [isEducator]);

  return courses ? (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 space-y-8 md:space-y-12 max-w-7xl mx-auto'>

      {/* 🚀 Mission Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#D84040]/10 border border-[#D84040]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#D84040]">Registry_Control</span>
          </div>
          <div className="h-px flex-1 bg-black/5"></div>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#1D1616] industrial-title">
            Asset_Inventory
          </h1>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#D84040] animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-black/30">Node: {courses.length.toString().padStart(2, '0')}_Established</span>
          </div>
        </div>
      </header>

      {/* 📟 Intelligence Stream: All Courses */}
      <div className="bg-white/40 backdrop-blur-xl border border-black/5 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-sm">
        <div className="table-container custom-scrollbar">
          <table className="w-full text-left industrial-table">
            <thead>
              <tr className="border-b border-black/5">
                <th className="px-6 md:px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/30">Course_Identity</th>
                <th className="px-6 md:px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/30 hidden sm:table-cell">Net_Yield</th>
                <th className="px-6 md:px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/30 hidden md:table-cell">Personnel_Count</th>
                <th className="px-6 md:px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/30 text-right">Deployment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {courses.map((course, index) => (
                <tr key={course._id} className="group hover:bg-white/60 transition-colors">
                  <td className="px-6 md:px-8 py-6">
                    <div className="flex items-center gap-4 md:gap-6">
                      <div className="relative shrink-0 group-hover:scale-105 transition-transform duration-500">
                        <div className="absolute inset-0 bg-[#D84040]/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative w-12 md:w-24 h-8 md:h-14 bg-[#F5F5F7] rounded-lg md:rounded-xl border border-black/5 overflow-hidden shadow-sm">
                          <img src={course.courseThumbnail} alt="Course" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm md:text-md font-black text-[#1D1616] tracking-tight truncate border-b border-transparent group-hover:border-[#D84040]/20 transition-all">{course.courseTitle}</span>
                        <div className="flex items-center gap-2 mt-1">
                          <ShieldCheck size={10} className="text-[#D84040] shrink-0" />
                          <span className="text-[8px] font-bold text-black/20 uppercase tracking-[0.2em] truncate">0x{course._id.slice(-4).toUpperCase()}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 md:px-8 py-6 hidden sm:table-cell">
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-black text-[#1D1616] tracking-tighter whitespace-nowrap">
                        {currency}{" "}
                        {Math.floor(
                          course.enrolledStudents.length *
                          (course.coursePrice -
                            (course.discount * course.coursePrice) / 100)
                        )}
                      </span>
                      <div className="w-1 h-1 rounded-full bg-green-500/30"></div>
                    </div>
                  </td>
                  <td className="px-6 md:px-8 py-6 hidden md:table-cell">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-black/5 flex items-center justify-center text-[#1D1616]">
                        <Users size={14} />
                      </div>
                      <span className="text-[12px] font-black text-[#1D1616] tracking-tighter whitespace-nowrap">{course.enrolledStudents.length.toString().padStart(2, '0')}</span>
                    </div>
                  </td>
                  <td className="px-6 md:px-8 py-6 text-right">
                    <div className="flex flex-col items-end whitespace-nowrap">
                      <span className="text-[11px] font-black text-[#1D1616] italic tracking-tight uppercase">
                        {new Date(course.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="text-[7px] font-bold text-black/20 uppercase tracking-widest mt-1">Global_Sync</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {courses.length === 0 && (
          <div className="p-16 md:p-24 text-center space-y-4">
            <Archive size={40} className="mx-auto text-black/10 animate-pulse" />
            <p className="text-[11px] font-black uppercase tracking-[0.5em] text-black/20 italic">No_Tactical_Archives_Found</p>
          </div>
        )}
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default MyCourses;

