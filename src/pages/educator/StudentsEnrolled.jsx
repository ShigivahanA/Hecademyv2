import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AppContext } from '../../context/AppContext';
import { toast } from "../../context/ToastContext";
import Loading from '../../components/student/Loading';
import {
  Users,
  ShieldCheck,
  Activity,
  Terminal,
  Calendar,
  ChevronRight,
  Cpu,
  Search
} from 'lucide-react';
import { motion } from 'framer-motion';

const StudentsEnrolled = () => {
  const { backendUrl, getToken, isEducator } = useContext(AppContext)
  const [enrolledStudents, setEnrolledStudents] = useState(null)

  const fetchEnrolledStudents = async () => {
    try {
      const token = await getToken()
      const { data } = await axios.get(backendUrl + '/api/educator/enrolled-students',
        { headers: { Authorization: `Bearer ${token}` } }
      )
      if (data.success) {
        setEnrolledStudents(data.enrolledStudents.reverse())
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (isEducator) {
      fetchEnrolledStudents()
    }
  }, [isEducator])

  return enrolledStudents ? (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 space-y-8 md:space-y-12 max-w-7xl mx-auto bg-white'>

      {/* 🚀 Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#4B87F8]/10 border border-[#4B87F8]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Audience List</span>
          </div>
          <div className="h-px flex-1 bg-[#4B87F8]/5"></div>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#4B87F8] industrial-title">
            ENROLLED <span className="text-[#FFD700]">STUDENTS</span>
          </h1>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/30">Total: {enrolledStudents.length}</span>
          </div>
        </div>
      </header>

      {/* Student List */}
      <div className="bg-white border-4 border-[#B0E0E6]/20 rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-sm">
        <div className="table-container custom-scrollbar">
          <table className="w-full text-left industrial-table">
            <thead>
              <tr className="border-b-2 border-[#4B87F8]/5 bg-[#B0E0E6]/5">
                <th className="px-6 md:px-10 py-8 text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/30 hidden sm:table-cell">#</th>
                <th className="px-6 md:px-10 py-8 text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/30">Student Name</th>
                <th className="px-6 md:px-10 py-8 text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/30">Course Title</th>
                <th className="px-6 md:px-10 py-8 text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/30 hidden sm:table-cell text-right">Join Date</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#4B87F8]/5">
              {enrolledStudents.map((item, index) => (
                <tr key={index} className="group hover:bg-[#B0E0E6]/10 transition-all duration-500">
                  <td className="px-6 md:px-10 py-8 hidden sm:table-cell">
                    <span className="text-[11px] font-black text-[#4B87F8]/20 group-hover:text-[#FFD700]">{(index + 1).toString().padStart(2, '0')}</span>
                  </td>
                  <td className="px-6 md:px-10 py-8">
                    <div className="flex items-center gap-5">
                      <div className="relative shrink-0">
                        <div className="absolute inset-0 bg-[#FFD700]/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <img
                          src={item.student.imageUrl}
                          alt="Profile"
                          className="relative w-12 h-12 rounded-[1.2rem] object-cover border-2 border-[#4B87F8]/10 group-hover:border-[#FFD700] transition-all duration-500 shadow-md"
                        />
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-base font-black text-[#4B87F8] tracking-tight truncate max-w-[120px] md:max-w-none">{item.student.name}</span>
                        <span className="text-[8px] font-bold text-[#4B87F8]/20 uppercase tracking-widest truncate">Active Student</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 md:px-10 py-8">
                    <div className="flex items-center gap-3">
                      <ShieldCheck size={14} className="text-[#4B87F8]/10 group-hover:text-[#FFD700] transition-colors shrink-0" />
                      <span className="text-xs md:text-sm font-bold text-[#4B87F8]/70 truncate max-w-[150px] md:max-w-[300px] uppercase tracking-wide italic leading-none">{item.courseTitle}</span>
                    </div>
                  </td>
                  <td className="px-6 md:px-10 py-8 hidden sm:table-cell text-right">
                    <div className="flex flex-col items-end whitespace-nowrap">
                      <span className="text-[11px] font-black text-[#4B87F8] italic tracking-tight uppercase">
                        {new Date(item.purchaseDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="text-[8px] font-bold text-[#4B87F8]/20 uppercase tracking-widest mt-1">Official</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {enrolledStudents.length === 0 && (
          <div className="p-16 md:p-32 text-center space-y-6">
            <Users size={60} className="mx-auto text-[#4B87F8]/10 animate-pulse" />
            <p className="text-xs font-black uppercase tracking-[0.5em] text-[#4B87F8]/20 italic">No students enrolled yet</p>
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
  ) : <Loading />
};

export default StudentsEnrolled;
