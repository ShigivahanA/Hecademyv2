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
    <div className='min-h-screen p-4 md:p-12 lg:p-16 space-y-8 md:space-y-12 max-w-7xl mx-auto'>

      {/* 🚀 Mission Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#D84040]/10 border border-[#D84040]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#D84040]">Personnel_Registry</span>
          </div>
          <div className="h-px flex-1 bg-black/5"></div>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#1D1616] industrial-title">
            Student_Registry
          </h1>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-black/30">Node: {enrolledStudents.length.toString().padStart(2, '0')}_Synchronized</span>
          </div>
        </div>
      </header>

      {/* 📟 Intelligence Stream: Enrolled Personnel */}
      <div className="bg-white/40 backdrop-blur-xl border border-black/5 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-sm">
        <div className="table-container custom-scrollbar">
          <table className="w-full text-left industrial-table">
            <thead>
              <tr className="border-b border-black/5">
                <th className="px-6 md:px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/30 hidden sm:table-cell">#</th>
                <th className="px-6 md:px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/30">Student_Identity</th>
                <th className="px-6 md:px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/30">Target_Archive</th>
                <th className="px-6 md:px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/30 hidden sm:table-cell text-right">Registry_Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {enrolledStudents.map((item, index) => (
                <tr key={index} className="group hover:bg-white/60 transition-colors">
                  <td className="px-6 md:px-8 py-6 hidden sm:table-cell">
                    <span className="text-[11px] font-black text-black/20 group-hover:text-[#D84040]">{(index + 1).toString().padStart(2, '0')}</span>
                  </td>
                  <td className="px-6 md:px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="relative shrink-0">
                        <div className="absolute inset-0 bg-[#D84040]/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <img
                          src={item.student.imageUrl}
                          alt="Profile"
                          className="relative w-10 h-10 rounded-xl object-cover ring-2 ring-transparent group-hover:ring-[#D84040]/20 transition-all duration-300 shadow-sm"
                        />
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-black text-[#1D1616] tracking-tight truncate max-w-[120px] md:max-w-none">{item.student.name}</span>
                        <span className="text-[8px] font-bold text-black/20 uppercase tracking-widest truncate">Link_Established</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 md:px-8 py-6">
                    <div className="flex items-center gap-2">
                      <ShieldCheck size={12} className="text-[#D84040]/30 group-hover:text-[#D84040] transition-colors shrink-0" />
                      <span className="text-[11px] font-bold text-black/60 truncate max-w-[150px] md:max-w-[240px] uppercase tracking-wide italic">{item.courseTitle}</span>
                    </div>
                  </td>
                  <td className="px-6 md:px-8 py-6 hidden sm:table-cell text-right">
                    <div className="flex flex-col items-end whitespace-nowrap">
                      <span className="text-[11px] font-black text-[#1D1616] italic tracking-tight uppercase">
                        {new Date(item.purchaseDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="text-[7px] font-bold text-black/20 uppercase tracking-widest mt-1">Verified</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {enrolledStudents.length === 0 && (
          <div className="p-16 md:p-24 text-center space-y-4">
            <Cpu size={40} className="mx-auto text-black/10 animate-pulse" />
            <p className="text-[11px] font-black uppercase tracking-[0.5em] text-black/20 italic">No_Operative_Records_Found</p>
          </div>
        )}
      </div>
    </div>
  ) : <Loading />
};

export default StudentsEnrolled;
