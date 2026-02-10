import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import { toast } from "../../context/ToastContext";
import Loading from '../../components/student/Loading';
import {
  Users,
  Terminal,
  ShieldCheck,
  Archive,
  Sparkles
} from 'lucide-react';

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
    <div className='min-h-screen p-4 md:p-12 lg:p-16 space-y-8 md:space-y-12 max-w-7xl mx-auto bg-white'>

      {/* Page Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-4 py-1.5 bg-[#4B87F8]/10 border border-[#4B87F8]/20 rounded-full">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Course Management</span>
          </div>
          <div className="h-px flex-1 bg-[#4B87F8]/10"></div>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#4B87F8] industrial-title">
            CLASS <span className="text-[#FFD700]">LIBRARY</span>
          </h1>
          <div className="flex items-center gap-3 px-5 py-2 bg-[#B0E0E6]/10 rounded-full border border-[#4B87F8]/10 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/60">Active: {courses.length} Classes</span>
          </div>
        </div>
      </header>

      {/* Courses List Table */}
      <div className="bg-white border-4 border-[#B0E0E6]/20 rounded-[3rem] overflow-hidden shadow-sm">
        <div className="table-container custom-scrollbar">
          <table className="w-full text-left industrial-table">
            <thead>
              <tr className="bg-[#B0E0E6]/5 border-b-2 border-[#4B87F8]/5">
                <th className="px-10 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/30">Course Details</th>
                <th className="px-10 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/30 hidden sm:table-cell">Total Revenue</th>
                <th className="px-10 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/30 hidden md:table-cell">Audience</th>
                <th className="px-10 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/30 text-right">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#4B87F8]/5">
              {courses.map((course) => (
                <tr key={course._id} className="group hover:bg-[#B0E0E6]/10 transition-all duration-500">
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-8">
                      <div className="relative shrink-0">
                        <div className="relative w-20 md:w-32 h-12 md:h-20 bg-[#F5F5F7] rounded-[1.5rem] border-2 border-[#B0E0E6]/40 overflow-hidden shadow-sm group-hover:border-[#4B87F8] transition-all duration-700">
                          <img src={course.courseThumbnail} alt="Course" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#4B87F8]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-base md:text-lg font-black text-[#4B87F8] tracking-tight truncate uppercase italic leading-none">{course.courseTitle}</span>
                        <div className="flex items-center gap-2 mt-3">
                          <ShieldCheck size={14} className="text-[#FFD700] shrink-0" />
                          <span className="text-[9px] font-black text-[#4B87F8]/30 uppercase tracking-[0.2em] truncate">Verified Content</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8 hidden sm:table-cell">
                    <div className="flex items-center gap-3">
                      <span className="text-[16px] font-black text-[#4B87F8] tracking-tighter whitespace-nowrap">
                        {currency}{" "}
                        {Math.floor(
                          course.enrolledStudents.length *
                          (course.coursePrice -
                            (course.discount * course.coursePrice) / 100)
                        )}
                      </span>
                      <div className="w-2 h-2 rounded-full bg-[#FFD700] opacity-50"></div>
                    </div>
                  </td>
                  <td className="px-10 py-8 hidden md:table-cell">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#4B87F8]/5 border border-[#4B87F8]/10 flex items-center justify-center text-[#4B87F8] group-hover:bg-[#4B87F8] group-hover:text-white transition-all duration-500 shadow-sm">
                        <Users size={18} />
                      </div>
                      <span className="text-[16px] font-black text-[#4B87F8] tracking-tighter whitespace-nowrap">{course.enrolledStudents.length.toString().padStart(2, '0')}</span>
                    </div>
                  </td>
                  <td className="px-10 py-8 text-right">
                    <div className="flex flex-col items-end whitespace-nowrap">
                      <span className="text-[11px] font-black text-[#4B87F8] italic tracking-tight uppercase">
                        {new Date(course.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="text-[9px] font-bold text-[#4B87F8]/20 uppercase tracking-widest mt-2 px-3 py-1 bg-[#B0E0E6]/10 rounded-lg">Official</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {courses.length === 0 && (
          <div className="p-24 md:p-40 text-center space-y-6 bg-[#B0E0E6]/5">
            <Archive size={64} className="mx-auto text-[#4B87F8]/10 animate-pulse" />
            <p className="text-[12px] font-black uppercase tracking-[0.5em] text-[#4B87F8]/20 italic">No courses in your library</p>
          </div>
        )}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(75, 135, 248, 0.1); border-radius: 99px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 215, 0, 0.2); }
      `}</style>
    </div>
  ) : (
    <Loading />
  );
};

export default MyCourses;
