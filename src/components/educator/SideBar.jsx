import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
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
  Terminal,
  PenTool,
  Library,
  Sparkles
} from 'lucide-react';

const SideBar = () => {
  const { isEducator } = useContext(AppContext)

  const menuItems = [
    { name: 'Dashboard', path: '/educator', icon: <LayoutDashboard size={20} />, id: '01' },
    { name: 'New Course', path: '/educator/add-course', icon: <PlusCircle size={20} />, id: '02' },
    { name: 'Class Library', path: '/educator/my-courses', icon: <BookOpen size={20} />, id: '03' },
    { name: 'Organizer', path: '/educator/manage-courses', icon: <Settings2 size={20} />, id: '04' },
    { name: 'Audience', path: '/educator/student-enrolled', icon: <Users size={20} />, id: '05' },
    { name: 'Help Desk', path: '/educator/student-questions', icon: <MessageSquare size={20} />, id: '06' },
    { name: 'Tests Center', path: '/educator/manage-quiz', icon: <BrainCircuit size={20} />, id: '07' },
    { name: 'Reviews', path: '/educator/manage-feedback', icon: <MessageCircle size={20} />, id: '08' },
    { name: 'Analysis', path: '/educator/feedback-analysis', icon: <BarChart3 size={20} />, id: '09' },
    { name: 'Write Article', path: '/educator/publish-blog', icon: <PenTool size={20} />, id: '10' },
    { name: 'Article Hub', path: '/educator/manage-blogs', icon: <Library size={20} />, id: '11' },
  ];

  return isEducator && (
    <div className='w-16 md:w-80 bg-white border-r-[3px] border-[#4B87F8]/10 flex flex-col relative z-20 py-8 px-3 md:px-6'>
      {/* Menu Header */}
      <div className="hidden md:flex flex-col mb-10 px-4">
        <div className="flex items-center gap-3 mb-3">
          <Sparkles size={14} className="text-[#FFD700] animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Control Center</span>
        </div>
        <div className="h-[2px] w-full bg-[#4B87F8]/5 relative overflow-hidden rounded-full">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFD700]/40 to-transparent w-full h-full animate-scan-horizontal"></div>
        </div>
      </div>

      <div className="space-y-2">
        {menuItems.map((item) => (
          <NavLink
            to={item.path}
            key={item.name}
            end={item.path === '/educator'}
            className={({ isActive }) =>
              `group relative flex items-center md:flex-row flex-col justify-center md:justify-between py-4 md:px-6 rounded-2xl border-[3px] transition-all duration-500 overflow-hidden ${isActive
                ? 'bg-[#4B87F8] border-white text-white shadow-lg shadow-[#4B87F8]/20 translate-x-1'
                : 'bg-white border-transparent text-[#4B87F8]/40 hover:bg-[#B0E0E6]/10 hover:text-[#4B87F8]'
              }`
            }
          >
            <div className="flex items-center gap-4 relative z-10">
              <div className="shrink-0 transition-transform duration-500 group-hover:scale-110">
                {item.icon}
              </div>
              <div className="hidden md:flex flex-col items-start">
                <span className="text-[11px] font-black uppercase tracking-widest">{item.name}</span>
                <span className={`text-[7px] font-bold opacity-30 mt-0.5 tracking-[0.2em] group-hover:opacity-100 transition-opacity`}>{item.id} // SEC</span>
              </div>
            </div>

            <ChevronRight size={14} className="hidden md:block opacity-0 group-hover:opacity-40 transition-all group-hover:translate-x-1" />
          </NavLink>
        ))}
      </div>

      {/* System Signature */}
      <div className="mt-auto hidden md:flex flex-col px-4 border-t-[3px] border-[#4B87F8]/5 pt-8">
        <span className="text-[8px] font-black text-[#4B87F8]/20 uppercase tracking-[0.5em]">Hecademy Portal</span>
        <span className="text-[7px] font-bold text-[#4B87F8]/40 uppercase tracking-[0.2em] mt-2">© 2026 Admin View</span>
      </div>

      <style>{`
        @keyframes scan-horizontal { from { transform: translateX(-100%); } to { transform: translateX(300%); } }
        .animate-scan-horizontal { animation: scan-horizontal 3s linear infinite; }
      `}</style>
    </div>
  );
};

export default SideBar;