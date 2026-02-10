import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import { toast } from "../../context/ToastContext";
import Loading from '../../components/student/Loading';
import {
  Users,
  Archive,
  Zap,
  Terminal,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { backendUrl, isEducator, currency, getToken } = useContext(AppContext)
  const [dashboardData, setDashboardData] = useState(null)

  const fetchDashboardData = async () => {
    try {
      const token = await getToken()
      const { data } = await axios.get(backendUrl + '/api/educator/dashboard',
        { headers: { Authorization: `Bearer ${token}` } }
      )
      if (data.success) {
        setDashboardData(data.dashboardData)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (isEducator) {
      fetchDashboardData()
    }
  }, [isEducator])

  return dashboardData ? (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 space-y-8 md:space-y-12 max-w-7xl mx-auto bg-white'>

      {/* Page Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-4 py-1.5 bg-[#4B87F8]/10 border border-[#4B87F8]/20 rounded-full">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Overview</span>
          </div>
          <div className="h-px flex-1 bg-[#4B87F8]/10"></div>
        </div>
        <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#4B87F8] industrial-title">
          EDUCATOR <span className="text-[#FFD700]">DASHBOARD</span>
        </h1>
      </header>

      {/* Quick Stats Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10'>
        {[
          { label: 'Total Students', value: dashboardData.enrolledStudentsData.length, icon: <Users size={24} />, trend: '+12.5%', color: '#4B87F8' },
          { label: 'Total Courses', value: dashboardData.totalCourses, icon: <Archive size={24} />, trend: 'Stable', color: '#FFD700' },
          { label: 'Total Earnings', value: `${currency}${Math.floor(dashboardData.totalEarnings)}`, icon: <Zap size={24} />, trend: '+8.2%', color: '#4B87F8' }
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className='group relative bg-white border-4 border-[#B0E0E6]/20 p-8 md:p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:shadow-[#4B87F8]/5 hover:border-[#4B87F8]/40 transition-all duration-500 overflow-hidden'
          >
            <div className='relative z-10 flex flex-col h-full justify-between'>
              <div className='flex justify-between items-start'>
                <div className='p-4 bg-[#B0E0E6]/20 border-2 border-[#4B87F8]/10 rounded-2xl text-[#4B87F8] group-hover:bg-[#4B87F8] group-hover:text-white transition-all duration-500 shadow-sm'>
                  {stat.icon}
                </div>
                <div className='flex items-center gap-1.5 px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20'>
                  <TrendingUp size={12} className="text-green-500" />
                  <span className='text-[10px] font-black text-green-600 uppercase tracking-widest'>{stat.trend}</span>
                </div>
              </div>

              <div className='mt-10 space-y-1.5'>
                <p className='text-4xl md:text-5xl font-black italic tracking-tighter text-[#4B87F8] group-hover:text-[#FFD700] transition-colors duration-500 leading-none'>{stat.value}</p>
                <p className='text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/30 group-hover:text-[#4B87F8]/60 transition-colors duration-500'>{stat.label}</p>
              </div>
            </div>
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,#B0E0E633,transparent)] rounded-full"></div>
          </motion.div>
        ))}
      </div>

      {/* Latest Activity: Recent Enrolments */}
      <section className='space-y-8'>
        <div className='flex items-center justify-between border-b-2 border-[#4B87F8]/5 pb-6'>
          <div className='flex items-center gap-4'>
            <div className="w-12 h-12 rounded-2xl bg-[#4B87F8] flex items-center justify-center text-white shadow-lg shadow-[#4B87F8]/20 border-2 border-white">
              <Sparkles size={22} />
            </div>
            <h2 className="text-2xl font-black italic uppercase tracking-tighter text-[#4B87F8]">RECENT ACTIVITY</h2>
          </div>
          <div className='hidden sm:flex items-center gap-2 px-4 py-2 bg-[#B0E0E6]/10 rounded-full border border-[#4B87F8]/10'>
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/60">Live Feed</span>
          </div>
        </div>

        <div className="bg-white border-4 border-[#B0E0E6]/20 rounded-[3rem] overflow-hidden shadow-sm">
          <div className="table-container custom-scrollbar">
            <table className="w-full text-left industrial-table">
              <thead>
                <tr className="bg-[#B0E0E6]/5 border-b-2 border-[#4B87F8]/5">
                  <th className="px-8 py-7 text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/30 hidden sm:table-cell text-center">ID</th>
                  <th className="px-8 py-7 text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/30">Student Name</th>
                  <th className="px-8 py-7 text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/30">Course Title</th>
                  <th className="px-8 py-7 text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/30 hidden md:table-cell text-right">Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[#4B87F8]/5">
                {dashboardData.enrolledStudentsData.map((item, index) => (
                  <tr key={index} className="group hover:bg-[#B0E0E6]/10 transition-all duration-500">
                    <td className="px-8 py-7 hidden sm:table-cell text-center">
                      <span className="text-[11px] font-black text-[#4B87F8]/20 group-hover:text-[#4B87F8]">{(index + 1).toString().padStart(2, '0')}</span>
                    </td>
                    <td className="px-8 py-7">
                      <div className="flex items-center gap-5">
                        <div className="relative shrink-0">
                          <img
                            src={item.student.imageUrl}
                            alt="Profile"
                            className="w-14 h-14 rounded-2xl object-cover border-2 border-white ring-4 ring-transparent group-hover:ring-[#FFD700]/30 transition-all duration-500 shadow-md"
                          />
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-base font-black text-[#4B87F8] tracking-tight truncate max-w-[120px] md:max-w-none uppercase">{item.student.name}</span>
                          <span className="text-[8px] font-bold text-[#4B87F8]/20 uppercase tracking-widest truncate italic">Active Access</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-7">
                      <div className="flex items-center gap-3">
                        <ShieldCheck size={16} className="text-[#4B87F8]/10 group-hover:text-[#FFD700] transition-colors shrink-0" />
                        <span className="text-xs md:text-sm font-bold text-[#4B87F8]/70 truncate max-w-[150px] md:max-w-[350px] uppercase tracking-wide italic leading-none">{item.courseTitle}</span>
                      </div>
                    </td>
                    <td className="px-8 py-7 hidden md:table-cell text-right">
                      <span className="px-5 py-2 bg-[#4B87F8]/5 rounded-xl text-[9px] font-black uppercase tracking-widest text-[#4B87F8]/60 group-hover:bg-[#4B87F8] group-hover:text-white transition-all duration-500 whitespace-nowrap border border-transparent group-hover:border-white shadow-sm">
                        Access Confirmed
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {dashboardData.enrolledStudentsData.length === 0 && (
            <div className="p-20 md:p-32 text-center space-y-6 bg-[#B0E0E6]/5">
              <Cpu size={48} className="mx-auto text-[#4B87F8]/10 animate-pulse" />
              <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[#4B87F8]/20 italic">No activity detected within the last 24h</p>
            </div>
          )}
        </div>
      </section>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(75, 135, 248, 0.1); border-radius: 99px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 215, 0, 0.2); }
      `}</style>
    </div>
  ) : <Loading />
}

export default Dashboard
