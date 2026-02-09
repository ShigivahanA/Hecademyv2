import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import { toast } from "../../context/ToastContext";
import Loading from '../../components/student/Loading';
import {
  Users,
  Archive,
  Zap,
  Activity,
  Terminal,
  ChevronRight,
  ShieldCheck,
  TrendingUp,
  Cpu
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
    <div className='min-h-screen p-4 md:p-12 lg:p-16 space-y-8 md:space-y-12 max-w-7xl mx-auto'>

      {/* 🚀 Mission Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#D84040]/10 border border-[#D84040]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#D84040]">System_Overview</span>
          </div>
          <div className="h-px flex-1 bg-black/5"></div>
        </div>
        <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#1D1616] industrial-title">
          Command_Control_Hub
        </h1>
      </header>

      {/* 📊 High-Density Metrics Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
        {[
          { label: 'Total Enrolments', value: dashboardData.enrolledStudentsData.length, icon: <Users size={24} />, trend: '+12.5%', color: '#D84040' },
          { label: 'Tactical Courses', value: dashboardData.totalCourses, icon: <Archive size={24} />, trend: 'Stable', color: '#1D1616' },
          { label: 'Net Earnings', value: `${currency}${Math.floor(dashboardData.totalEarnings)}`, icon: <Zap size={24} />, trend: '+8.2%', color: '#D84040' }
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className='group relative bg-white border border-black/5 p-6 md:p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:shadow-red-500/5 transition-all duration-500 overflow-hidden'
          >
            <div className='relative z-10 flex flex-col h-full justify-between'>
              <div className='flex justify-between items-start'>
                <div className='p-3 bg-white border border-black/5 rounded-2xl shadow-sm text-[#D84040] group-hover:bg-[#1D1616] group-hover:text-white transition-colors duration-500'>
                  {stat.icon}
                </div>
                <div className='flex items-center gap-1 px-2 py-0.5 bg-green-500/10 rounded-full'>
                  <TrendingUp size={10} className="text-green-500" />
                  <span className='text-[10px] font-black text-green-500'>{stat.trend}</span>
                </div>
              </div>

              <div className='mt-8 space-y-1'>
                <p className='text-3xl md:text-4xl font-black italic tracking-tighter text-[#1D1616]'>{stat.value}</p>
                <p className='text-[10px] font-black uppercase tracking-[0.2em] text-black/30 group-hover:text-[#D84040] transition-colors'>{stat.label}</p>
              </div>
            </div>
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,#D8404008,transparent)] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-[#D84040] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
          </motion.div>
        ))}
      </div>

      {/* 📟 Intelligence Stream: Latest Enrolments */}
      <section className='space-y-6'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className="w-8 h-8 rounded-lg bg-[#1D1616] flex items-center justify-center text-white">
              <Terminal size={14} />
            </div>
            <h2 className="text-xl font-black italic uppercase tracking-tighter text-[#1D1616]">Recent_Nodal_Syncs</h2>
          </div>
          <div className='hidden sm:flex items-center gap-2'>
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-black/30">Protocol: Live</span>
          </div>
        </div>

        <div className="bg-white/40 backdrop-blur-xl border border-black/5 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-sm">
          <div className="table-container custom-scrollbar">
            <table className="w-full text-left industrial-table">
              <thead>
                <tr className="border-b border-black/5">
                  <th className="px-6 md:px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/30 hidden sm:table-cell">#</th>
                  <th className="px-6 md:px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/30">Student_Identity</th>
                  <th className="px-6 md:px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/30">Target_Module</th>
                  <th className="px-6 md:px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-black/30 hidden md:table-cell text-right">Registry_Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {dashboardData.enrolledStudentsData.map((item, index) => (
                  <tr key={index} className="group hover:bg-white/60 transition-colors">
                    <td className="px-6 md:px-8 py-6 hidden sm:table-cell">
                      <span className="text-[11px] font-black text-black/20 group-hover:text-[#D84040]">{(index + 1).toString().padStart(2, '0')}</span>
                    </td>
                    <td className="px-6 md:px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="relative shrink-0">
                          <img
                            src={item.student.imageUrl}
                            alt="Profile"
                            className="w-10 h-10 rounded-xl object-cover ring-2 ring-transparent group-hover:ring-[#D84040]/20 transition-all duration-300"
                          />
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-black text-[#1D1616] tracking-tight truncate max-w-[120px] md:max-w-none">{item.student.name}</span>
                          <span className="text-[8px] font-bold text-black/20 uppercase tracking-widest truncate">Active_Link</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 md:px-8 py-6">
                      <div className="flex items-center gap-2">
                        <ShieldCheck size={12} className="text-[#D84040]/30 group-hover:text-[#D84040] transition-colors shrink-0" />
                        <span className="text-[11px] font-bold text-black/60 truncate max-w-[150px] md:max-w-[200px] uppercase tracking-wide italic">{item.courseTitle}</span>
                      </div>
                    </td>
                    <td className="px-6 md:px-8 py-6 hidden md:table-cell text-right">
                      <span className="px-3 py-1 bg-black/5 rounded-md text-[8px] font-black uppercase tracking-widest text-black/40 group-hover:bg-[#1D1616] group-hover:text-white transition-all whitespace-nowrap">
                        Verified_Entry
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {dashboardData.enrolledStudentsData.length === 0 && (
            <div className="p-12 md:p-20 text-center space-y-4">
              <Cpu size={32} className="mx-auto text-black/10 animate-pulse" />
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-black/20 italic">No_Recent_Transmissions_Detected</p>
            </div>
          )}
        </div>
      </section>
    </div>
  ) : <Loading />
}

export default Dashboard
