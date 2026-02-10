import React, { useContext, useState, useRef, useEffect } from 'react';
import { assets } from '../../assets/assets';
import { Link, useLocation } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { toast } from "../../context/ToastContext";
import axios from 'axios';
import { Terminal, Cpu, Activity, ShieldCheck, User, LogOut, UserCircle, LayoutDashboard, Code, Sparkles, BookOpen, Trophy, Compass, Search } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const { backendUrl, isEducator, setIsEducator, navigate, getToken, userData, logout, token, loadingUser } = useContext(AppContext);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const desktopMenuRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // 🖱️ Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const isOutsideDesktop = desktopMenuRef.current && !desktopMenuRef.current.contains(event.target);
      const isOutsideMobile = mobileMenuRef.current && !mobileMenuRef.current.contains(event.target);

      if (isOutsideDesktop && isOutsideMobile) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const becomeEducator = async () => {
    try {
      if (isEducator) {
        navigate('/educator');
        return;
      }
      const token = await getToken();
      const { data } = await axios.get(backendUrl + '/api/educator/update-role', { headers: { Authorization: `Bearer ${token}` } });
      if (data.success) {
        toast.success(data.message);
        setIsEducator(true);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  // 🧭 Link Config
  const studentLinks = [
    { name: 'Code Editor', path: '/code-editor', icon: Code },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Profile', path: '/profile', icon: UserCircle },
  ];

  return (
    <nav className="w-full bg-[#B0E0E6] border-b-4 border-[#4B87F8] shadow-[0_4px_0_0_#FFD700] relative z-[1000]">
      <div className="max-w-[1440px] mx-auto h-20 px-6 md:px-12 flex items-center justify-between">

        {/* 🚀 Brand & Platform Label */}
        <div
          className="flex items-center gap-6 cursor-pointer group"
          onClick={() => navigate('/')}
        >
          <img src={assets.logo} alt="Logo" className="w-[120px] md:w-[140px] transition-transform duration-500 group-hover:scale-105" />

          <div className="hidden lg:flex items-center gap-3 border-l border-gray-100 pl-6">
            <div className="w-2 h-2 rounded-full bg-[#FFD700] shadow-[0_0_10px_#FFD70044]"></div>
            <span className="text-[10px] font-black text-[#FFFFFF] uppercase tracking-[0.4em] italic">Hecademy_Core</span>
          </div>
        </div>

        {/* 🧭 Desktop Actions Matrix */}
        <div className="hidden md:flex items-center gap-10">

          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            {userData && !isEducator && studentLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`group relative px-5 py-2 text-[11px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2.5 ${location.pathname === link.path ? 'text-[#FFD700]' : 'text-gray-400 hover:text-gray-900'
                  }`}
              >
                <link.icon size={15} className={`transition-colors ${location.pathname === link.path ? 'text-[#FFD700]' : 'text-gray-300 group-hover:text-gray-900'}`} />
                {link.name}
                <div className={`absolute -bottom-7 left-0 w-full h-[3px] bg-[#FFD700] transition-transform duration-500 origin-left ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></div>
              </Link>
            ))}
          </div>

          <div className="w-px h-6 bg-gray-100"></div>

          {/* User / Auth Section */}
          <div className="flex items-center gap-6">
            {loadingUser ? (
              <div className="w-10 h-10 rounded-full bg-gray-50 animate-pulse"></div>
            ) : token && userData ? (
              <div className="relative" ref={desktopMenuRef}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-3 group"
                >
                  <div className="flex flex-col items-end mr-1 hidden xl:flex">
                    <span className="text-[10px] font-black text-gray-900 uppercase tracking-tighter">{userData.name.split(' ')[0]}</span>
                    <span className="text-[7px] font-bold text-[#FFFFFF] uppercase tracking-widest">Premium_Student</span>
                  </div>
                  <div className="relative w-11 h-11 transition-all duration-300 group-hover:p-0.5">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#FFD700] to-[#4B87F8] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative w-full h-full bg-white rounded-[1.1rem] border-2 border-gray-100 p-0.5 overflow-hidden transition-all duration-300 group-hover:rounded-2xl">
                      {userData.imageUrl ? (
                        <img src={userData.imageUrl} alt="" className="w-full h-full object-cover rounded-[0.9rem] group-hover:rounded-xl" />
                      ) : (
                        <div className="w-full h-full bg-gray-50 flex items-center justify-center text-gray-400">
                          <User size={20} />
                        </div>
                      )}
                    </div>
                  </div>
                </button>

                {/* 🎀 Registry Dropdown */}
                {showUserMenu && (
                  <div className="absolute top-full right-0 mt-4 w-60 bg-white border border-gray-100 shadow-[20px_20px_60px_rgba(0,0,0,0.05)] rounded-2xl z-[1100] animate-in fade-in slide-in-from-top-2 duration-300 overflow-hidden">
                    <div className="p-5 border-b border-gray-50 bg-gray-50/50">
                      <p className="text-[10px] font-black text-gray-900 uppercase tracking-widest truncate">{userData.name}</p>
                      <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-1 truncate">{userData.email}</p>
                    </div>

                    <div className="p-2">
                      {isEducator && (
                        <button
                          onClick={becomeEducator}
                          className="flex items-center gap-3 w-full px-4 py-3 text-[10px] font-black text-[#FFD700] uppercase tracking-widest hover:bg-[#FFD700]/05 transition-colors rounded-xl mb-1"
                        >
                          <Terminal size={14} />
                          Teaching Centre
                        </button>
                      )}
                      <Link
                        to="/profile"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center gap-3 w-full px-4 py-3 text-[10px] font-black text-gray-600 uppercase tracking-widest hover:bg-gray-50 transition-colors rounded-xl mb-1"
                      >
                        <UserCircle size={14} />
                        Account
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-[10px] font-black text-red-500 uppercase tracking-widest hover:bg-red-50 transition-colors rounded-xl"
                      >
                        <LogOut size={14} />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="group relative px-10 py-3 bg-[#FFD700] text-white text-[11px] font-black uppercase tracking-[0.3em] italic rounded-xl overflow-hidden shadow-[8px_8px_0_0_#4B87F8] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <ShieldCheck size={14} />
                  Hecademy_Login
                </span>
                <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
              </button>
            )}
          </div>
        </div>

        {/* 📱 Mobile Interface */}
        <div className='md:hidden flex items-center gap-4'>
          {token && userData ? (
            <div className="relative" ref={mobileMenuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="w-10 h-10 rounded-xl border-2 border-gray-100 bg-white shadow-sm p-0.5 overflow-hidden"
              >
                {userData.imageUrl ? (
                  <img src={userData.imageUrl} alt="" className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <User size={18} className="text-gray-400 mx-auto mt-1.5" />
                )}
              </button>

              {showUserMenu && (
                <div className="absolute top-full right-0 mt-3 w-52 bg-white shadow-2xl rounded-2xl border border-gray-100 p-2 z-[1100] animate-in fade-in slide-in-from-top-2">
                  <div className="p-3 border-b border-gray-50 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FFD700]"></div>
                    <p className="text-[9px] font-black text-gray-900 uppercase truncate">{userData.name.split(' ')[0]}</p>
                  </div>
                  <div className="py-1">
                    {userData && !isEducator && studentLinks.map(link => (
                      <Link key={link.path} to={link.path} onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-4 py-3 text-[10px] font-bold text-gray-400 hover:text-[#FFD700] hover:bg-gray-50 rounded-xl transition-all uppercase tracking-widest">
                        <link.icon size={14} /> {link.name}
                      </Link>
                    ))}
                    {isEducator && (
                      <button
                        onClick={() => { becomeEducator(); setShowUserMenu(false); }}
                        className="flex items-center gap-3 w-full px-4 py-3 text-[10px] font-bold text-[#FFD700] hover:bg-gray-50 rounded-xl transition-all uppercase tracking-widest"
                      >
                        <Terminal size={14} /> Teaching Centre
                      </button>
                    )}
                  </div>
                  <Link
                    to="/profile"
                    onClick={() => setShowUserMenu(false)}
                    className="flex items-center gap-3 w-full px-4 py-3 text-[10px] font-black text-gray-600 uppercase tracking-widest hover:bg-gray-50 transition-colors rounded-xl mb-1"
                  >
                    <UserCircle size={14} />
                    Account
                  </Link>
                  <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-3 text-[10px] font-bold text-red-500 uppercase tracking-wider border-t border-gray-50">
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2 bg-[#FFD700] text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-[4px_4px_0_0_#4B87F8]"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
