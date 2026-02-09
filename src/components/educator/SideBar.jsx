import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { assets } from '../../assets/assets';
import { AppContext } from '../../context/AppContext';
import {
  LayoutDashboard,
  PlusCircle,
  BookOpen,
  Settings2,
  Users,
  MessageSquare,
  BrainCircuit,
  MessageCircle,
  BarChart3,
  ChevronRight,
  Terminal
} from 'lucide-react';
import { motion } from 'framer-motion';

const SideBar = () => {
  const { isEducator } = useContext(AppContext)

  const menuItems = [
    { name: 'Dashboard', path: '/educator', icon: <LayoutDashboard size={20} />, id: '01' },
    { name: 'Add Course', path: '/educator/add-course', icon: <PlusCircle size={20} />, id: '02' },
    { name: 'My Courses', path: '/educator/my-courses', icon: <BookOpen size={20} />, id: '03' },
    { name: 'Manage Courses', path: '/educator/manage-courses', icon: <Settings2 size={20} />, id: '04' },
    { name: 'Student Enrolled', path: '/educator/student-enrolled', icon: <Users size={20} />, id: '05' },
    { name: 'Student Questions', path: '/educator/student-questions', icon: <MessageSquare size={20} />, id: '06' },
    { name: 'Manage Quiz', path: '/educator/manage-quiz', icon: <BrainCircuit size={20} />, id: '07' },
    { name: 'Manage Feedback', path: '/educator/manage-feedback', icon: <MessageCircle size={20} />, id: '08' },
    { name: 'Analysis', path: '/educator/feedback-analysis', icon: <BarChart3 size={20} />, id: '09' },
  ];

  return isEducator && (
    <div className='w-16 md:w-80 bg-white border-r border-black/5 flex flex-col relative z-20 py-8 px-3 md:px-6'>
      {/* Module Identity Header */}
      <div className="hidden md:flex flex-col mb-10 px-4">
        <div className="flex items-center gap-2 mb-2">
          <Terminal size={12} className="text-[#D84040]" />
          <span className="text-[9px] font-black uppercase tracking-[0.3em] text-black/40">Navigation_Matrix</span>
        </div>
        <div className="h-px w-full bg-black/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D84040]/30 to-transparent w-full h-full animate-pulse"></div>
        </div>
      </div>

      <div className="space-y-2">
        {menuItems.map((item) => (
          <NavLink
            to={item.path}
            key={item.name}
            end={item.path === '/educator'}
            className={({ isActive }) =>
              `group relative flex items-center md:flex-row flex-col justify-center md:justify-between py-3.5 md:py-4 md:px-5 rounded-2xl transition-all duration-300 overflow-hidden ${isActive
                ? 'bg-[#1D1616] text-white shadow-[0_10px_30px_rgba(0,0,0,0.1)]'
                : 'text-black/40 hover:bg-black/5 hover:text-[#1D1616]'
              }`
            }
          >
            <div className="flex items-center gap-4 relative z-10">
              <div className="shrink-0 transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </div>
              <div className="hidden md:flex flex-col items-start">
                <span className="text-[11px] font-black uppercase tracking-widest">{item.name}</span>
                <span className="text-[7px] font-bold opacity-30 mt-0.5 tracking-[0.2em]">NODE_{item.id}</span>
              </div>
            </div>

            <ChevronRight size={14} className="hidden md:block opacity-0 group-hover:opacity-40 transition-all group-hover:translate-x-1" />

            {/* Active Glow State */}
            <div className="absolute top-0 right-0 bottom-0 w-1.5 bg-[#D84040] translate-x-full group-[.active]:translate-x-0 transition-transform duration-500"></div>
          </NavLink>
        ))}
      </div>

      {/* OS Signature */}
      <div className="mt-auto hidden md:flex flex-col px-4 border-t border-black/5 pt-8">
        <span className="text-[8px] font-black text-black/10 uppercase tracking-[0.5em]">Hecademy_OS</span>
        <span className="text-[7px] font-bold text-[#D84040]/30 uppercase tracking-[0.2em] mt-2">v2.1.0_PRO_DECK</span>
      </div>
    </div>
  );
};

export default SideBar;