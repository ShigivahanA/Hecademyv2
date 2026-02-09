import React, { useContext, useEffect, useState, useRef } from "react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import { toast } from "../../context/ToastContext";
import Loading from "../../components/student/Loading";
import Footer from "../../components/student/Footer";
import { Award, Target, Zap, ShieldAlert, Activity, Layout, ChevronLeft, Terminal } from "lucide-react";

const Leaderboard = () => {
  const { backendUrl, getToken, userData, isEducator, navigate } = useContext(AppContext);
  const [loading, setLoading] = useState(true);
  const [leaderboard, setLeaderboard] = useState([]);
  const intervalRef = useRef(null);

  // 🚫 Blocklist of users
  const blockedUsers = [
    "user_32g4gPbfjrB9tHbEPwqUXnh0wel",
    "user_335XtmAQo0FtLNgyIJDK01Wrf4f",
  ];

  // ✅ Fetch Leaderboard
  const fetchLeaderboard = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get(`${backendUrl}/api/user/leaderboard`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        const filtered = (data.leaderboard || []).filter(
          (user) => !blockedUsers.includes(user._id)
        );

        const hasChanged = JSON.stringify(filtered) !== JSON.stringify(leaderboard);
        if (hasChanged) setLeaderboard(filtered);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Leaderboard fetch failed:", error);
      if (leaderboard.length === 0) toast.error("Failed to load leaderboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isEducator) {
      fetchLeaderboard();
      intervalRef.current = setInterval(fetchLeaderboard, 3000);
      return () => clearInterval(intervalRef.current);
    } else {
      setLoading(false);
    }
  }, [isEducator]);

  if (loading) return <Loading />;

  // 🔒 Restrict educators
  if (isEducator) {
    return (
      <div className="min-h-screen bg-[#1D1616] flex flex-col justify-center items-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#D84040 1px, transparent 1px), linear-gradient(90deg, #D84040 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D84040]/10 blur-[120px] rounded-full"></div>

        <div className="max-w-md w-full bg-white/5 backdrop-blur-2xl border border-[#D84040]/30 rounded-[3rem] p-10 md:p-14 text-center relative z-10 shadow-3xl">
          <div className="w-20 h-20 bg-[#D84040]/20 rounded-3xl flex items-center justify-center text-[#D84040] mx-auto mb-8 animate-pulse">
            <ShieldAlert size={40} />
          </div>
          <h1 className="text-3xl font-black italic text-white uppercase tracking-tighter mb-4">
            Security_Alert
          </h1>
          <p className="text-gray-400 text-sm font-bold uppercase tracking-widest leading-relaxed mb-10">
            Nodal Hierarchy access is restricted to operational learners only. Educator credentials invalidated.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-[#D84040] text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-[#D84040]/80 transition-all flex items-center justify-center gap-3 group"
          >
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Terminate_Session
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] selection:bg-[#D84040]/10 selection:text-[#D84040]">

      {/* 🚀 Tactical Header */}
      <div className="bg-[#1D1616] pt-24 pb-32 px-6 md:px-10 lg:px-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full md:w-[60%] h-full bg-gradient-to-l from-[#D84040]/5 to-transparent"></div>
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-10 relative z-10">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-1 bg-[#D84040]"></div>
              <span className="text-xs font-black uppercase tracking-[0.5em] text-[#D84040] italic">Hiearchy_Readout_V.01</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-white uppercase leading-[0.85]">
              Nodal<br />
              <span className="text-[#D84040]">Hierarchy</span>
            </h1>
            <p className="text-gray-500 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] max-w-sm">
              Operational sequence rankings based on nodal synchronization efficiency.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-[#D84040]/20 flex items-center justify-center text-[#D84040]">
                <Target size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Active_Nodes</p>
                <p className="text-3xl font-black text-white italic">{leaderboard.length}</p>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center text-green-500">
                <Activity size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Update_Pulse</p>
                <p className="text-3xl font-black text-white italic">3s</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 -mt-16 relative z-20 pb-24">

        {/* 🏆 Top Tier Holograms */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {leaderboard.slice(0, 3).map((user, idx) => (
            <div key={user._id} className={`relative group p-8 rounded-[3rem] border transition-all duration-500 flex flex-col items-center text-center ${idx === 0 ? 'bg-[#1D1616] border-[#D84040]/30 shadow-2xl scale-105 z-10' : 'bg-white border-gray-100 shadow-sm md:mt-8'
              }`}>
              {idx === 0 && <div className="absolute top-0 right-0 w-32 h-32 bg-[#D84040]/10 blur-[60px] rounded-full"></div>}
              <div className={`w-20 h-20 rounded-3xl overflow-hidden mb-6 relative p-1 ${idx === 0 ? 'bg-gradient-to-br from-[#D84040] to-orange-500' : 'bg-[#F1F5F9]'}`}>
                <img src={user.imageUrl || "/default-avatar.png"} alt={user.name} className="w-full h-full object-cover rounded-2xl border-2 border-transparent" />
                {idx === 0 && <div className="absolute inset-0 border-2 border-white/20 animate-pulse rounded-2xl"></div>}
              </div>

              <div className="space-y-1 mb-6">
                <p className={`text-[10px] font-black uppercase tracking-[0.4em] ${idx === 0 ? 'text-[#D84040]' : 'text-gray-400'}`}>
                  {idx === 0 ? 'PRIME_NODE' : idx === 1 ? 'VECTOR_ELITE' : 'APEX_ENTRY'}
                </p>
                <h3 className={`text-xl font-black uppercase italic tracking-tighter ${idx === 0 ? 'text-white' : 'text-gray-800'}`}>
                  {user.name}
                </h3>
              </div>

              <div className={`px-6 py-3 rounded-2xl font-black italic flex items-center gap-3 ${idx === 0 ? 'bg-white/5 text-white' : 'bg-gray-50 text-gray-800'}`}>
                <Terminal size={14} className={idx === 0 ? 'text-[#D84040]' : 'text-gray-400'} />
                <span>{user.totalScore || 0} <span className="text-[10px] opacity-50">PTS</span></span>
              </div>

              {idx === 0 && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D84040] text-white px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                  RANK_01
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 📋 Digital Registry Table */}
        <div className="bg-white rounded-[2rem] md:rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden">
          <div className="p-6 md:p-10 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-[#1D1616] animate-pulse"></div>
              <h2 className="text-lg md:text-xl font-black uppercase italic tracking-tighter">System_Registry_Logs</h2>
            </div>
            <div className="flex items-center gap-2 text-[9px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <span className="text-[#D84040]">NODE_HASH:</span> <span className="hidden xs:inline">0x8F2E...9A</span><span className="xs:hidden">0x8F...</span>
            </div>
          </div>

          <div className="overflow-x-auto overflow-y-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#F8FAFC]">
                  <th className="px-5 md:px-10 py-4 md:py-6 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic">Pos</th>
                  <th className="px-5 md:px-10 py-4 md:py-6 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic">Identity_Core</th>
                  <th className="px-5 md:px-10 py-4 md:py-6 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic text-right">Score</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((user, index) => {
                  const isCurrentUser = user._id === userData?._id;
                  return (
                    <tr key={user._id} className={`group border-b border-gray-50 last:border-0 hover:bg-[#F8FAFC] transition-colors ${isCurrentUser ? 'bg-blue-50/50' : ''}`}>
                      <td className="px-5 md:px-10 py-4 md:py-6">
                        <span className={`text-base md:text-lg font-black italic ${index < 3 ? 'text-[#D84040]' : 'text-gray-300'}`}>
                          #{index + 1 < 10 ? `0${index + 1}` : index + 1}
                        </span>
                      </td>
                      <td className="px-5 md:px-10 py-4 md:py-6">
                        <div className="flex items-center gap-3 md:gap-5">
                          <div className="relative w-10 h-10 md:w-12 md:h-12 flex-shrink-0">
                            <img src={user.imageUrl || "/default-avatar.png"} alt="" className="w-full h-full object-cover rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500" />
                            {isCurrentUser && <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-blue-500 border-2 border-white rounded-full"></div>}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs md:text-sm font-black text-gray-800 uppercase tracking-tight flex items-center gap-2 truncate">
                              {user.name}
                              {isCurrentUser && <span className="hidden xs:inline bg-blue-100 text-blue-600 text-[8px] px-2 py-0.5 rounded-full flex-shrink-0">LOCAL_USER</span>}
                            </p>
                            <p className="text-[8px] md:text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5 truncate hidden xs:block">V_HASH: {user._id.slice(-8).toUpperCase()}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 md:px-10 py-4 md:py-6 text-right">
                        <div className="inline-flex flex-col items-end">
                          <span className="text-base md:text-lg font-black italic text-gray-800 leading-none">{user.totalScore || 0}</span>
                          <span className="text-[8px] md:text-[9px] font-black text-gray-300 uppercase leading-none mt-1 hidden xs:block">Sync_Points</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 📟 Tactical Footer */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-10 py-4.5 bg-[#1D1616] text-white rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.3em] hover:bg-[#D84040] transition-all shadow-2xl shadow-black/20 flex items-center gap-3 group"
            >
              <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Return_To_Base
            </button>
          </div>

          <div className="flex items-center gap-4 text-[9px] font-black text-gray-400 uppercase tracking-widest italic">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span>Registry_Stable</span>
            </div>
            <div className="w-px h-3 bg-gray-200"></div>
            <span>Protocol_Active</span>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default Leaderboard;


