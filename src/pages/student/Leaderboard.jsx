import React, { useContext, useEffect, useState, useRef } from "react";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import { toast } from "../../context/ToastContext";
import Loading from "../../components/student/Loading";
import Footer from "../../components/student/Footer";
import { Award, Target, Zap, ShieldAlert, Activity, Layout, ChevronLeft, Terminal, Cpu, Database, ChevronRight, Users } from "lucide-react";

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
          (user) => !blockedUsers.includes(user._id) && !user.isEducator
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
      <div className="min-h-screen bg-white flex flex-col justify-center items-center p-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#4B87F8 1px, transparent 1px), linear-gradient(90deg, #4B87F8 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4B87F8]/5 blur-[150px] rounded-full"></div>

        <div className="max-w-xl w-full bg-white border-4 border-[#4B87F8]/10 rounded-[4rem] p-12 md:p-20 text-center relative z-10 shadow-[30px_30px_60px_rgba(75,135,248,0.05)]">
          <div className="w-24 h-24 bg-[#B0E0E6]/20 rounded-[2.5rem] flex items-center justify-center text-[#4B87F8] mx-auto mb-10 border-2 border-[#4B87F8]/5 shadow-sm">
            <ShieldAlert size={48} className="animate-pulse" />
          </div>
          <h1 className="text-4xl font-black italic text-[#4B87F8] uppercase tracking-tighter mb-6 leading-none">
            Access <span className="text-[#FFD700]">Restricted</span>
          </h1>
          <p className="text-[#4B87F8]/60 text-sm font-black uppercase tracking-[0.2em] leading-relaxed mb-12 italic">
            Participating rankings are restricted to students. Educator accounts are excluded from these rankings.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-[#4B87F8] text-white py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.4em] hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all flex items-center justify-center gap-4 group shadow-[15px_15px_0_0_#B0E0E6] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-2 transition-transform" />
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">

      {/* Intelligence Header */}
      <div className="bg-[#B0E0E6]/10 pt-28 pb-40 px-8 md:px-14 lg:px-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full md:w-[70%] h-full bg-[#4B87F8]/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4B87F8 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12 relative z-10">
          <div className="space-y-8 flex-1">
            <div className="flex items-center gap-5">
              <div className="w-16 h-1 bg-[#FFD700] rounded-full"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.6em] text-[#4B87F8] italic">Community Hub</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter text-[#4B87F8] uppercase leading-[0.85]">
              OUR<br />
              <span className="text-[#FFD700]">STUDENTS</span>
            </h1>
            <p className="text-[#4B87F8]/40 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] max-w-lg italic">
              A list of students currently participating in the Hecademy ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 w-full md:w-auto min-w-[400px]">
            <div className="bg-white p-8 rounded-[3rem] border-2 border-[#4B87F8]/5 flex items-center gap-6 group hover:border-[#4B87F8]/20 transition-all shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-[#B0E0E6]/20 flex items-center justify-center text-[#4B87F8] border border-[#4B87F8]/10 group-hover:scale-110 transition-transform">
                <Users size={28} />
              </div>
              <div>
                <p className="text-[9px] font-black text-[#4B87F8]/40 uppercase tracking-widest leading-none mb-2">Participants</p>
                <p className="text-4xl font-black text-[#4B87F8] italic tracking-tighter">{leaderboard.length}</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[3rem] border-2 border-[#4B87F8]/5 flex items-center gap-6 group hover:border-[#4B87F8]/20 transition-all shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-[#B0E0E6]/20 flex items-center justify-center text-[#FFD700] border border-[#FFD700]/10 group-hover:scale-110 transition-transform">
                <Activity size={28} className="animate-pulse" />
              </div>
              <div>
                <p className="text-[9px] font-black text-[#FFD700]/60 uppercase tracking-widest leading-none mb-2">Live Sync</p>
                <p className="text-4xl font-black text-[#4B87F8] italic tracking-tighter">ON</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-grow max-w-[1600px] mx-auto px-8 md:px-14 lg:px-24 -mt-24 relative z-20 pb-32">

        {/* 🏆 Feature List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {leaderboard.slice(0, 3).map((user, idx) => (
            <div
              key={user._id}
              className="bg-white p-12 rounded-[4rem] border-4 border-[#B0E0E6]/20 shadow-xl flex flex-col items-center text-center transition-all hover:border-[#4B87F8]/50 hover:scale-[1.02] duration-500"
            >
              <div className="w-12 h-1 bg-[#4B87F8]/10 rounded-full mb-8"></div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/40 italic mb-2">Student Name</p>
              <h3 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter leading-none text-[#4B87F8] whitespace-normal break-words w-full">
                {user.name}
              </h3>
            </div>
          ))}
        </div>

        {/* Global Rankings Infrastructure */}
        <div className="bg-white rounded-[4rem] border-4 border-[#4B87F8]/10 shadow-[40px_40px_80px_rgba(0,0,0,0.02)] overflow-hidden">
          <div className="p-10 md:p-14 border-b-4 border-[#4B87F8]/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div className="flex items-center gap-6">
              <div className="w-3 h-12 bg-[#FFD700] rounded-full"></div>
              <div className="space-y-1">
                <h2 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter text-[#4B87F8]">Student Directory</h2>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-[2px] bg-[#4B87F8]/20"></div>
                  <span className="text-[10px] font-black uppercase text-[#4B87F8]/40 tracking-widest italic">Identity Sync Active</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.4em] italic">
              <Cpu size={16} /> Data Feed: Synchronized
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#B0E0E6]/5">
                  <th className="px-10 md:px-16 py-10 text-[11px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/60 italic">Full Name</th>
                  <th className="px-10 md:px-16 py-10 text-[11px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/60 italic text-right">Identifier</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((user, index) => {
                  const isCurrentUser = user._id === userData?._id;
                  return (
                    <tr
                      key={user._id}
                      className={`group border-b-2 border-[#4B87F8]/5 last:border-0 hover:bg-[#B0E0E6]/10 transition-all duration-500
                        ${isCurrentUser ? 'bg-[#4B87F8]/5' : ''}`}
                    >
                      <td className="px-10 md:px-16 py-10">
                        <div className="flex items-center gap-5">
                          {isCurrentUser && (
                            <div className="w-2 h-2 bg-[#FFD700] rounded-full animate-pulse"></div>
                          )}
                          <p className={`text-xl md:text-2xl font-black uppercase italic tracking-tighter transition-colors ${isCurrentUser ? 'text-[#FFD700]' : 'text-[#4B87F8]'}`}>
                            {user.name}
                          </p>
                          {isCurrentUser && (
                            <span className="bg-[#FFD700] text-[#4B87F8] text-[8px] px-3 py-1 rounded-lg font-black uppercase tracking-widest italic shadow-sm ml-2">You</span>
                          )}
                        </div>
                      </td>
                      <td className="px-10 md:px-16 py-10 text-right">
                        <span className="text-[10px] font-black text-[#4B87F8]/20 uppercase tracking-[0.4em] italic">Student</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tactical Footer Operations */}
        <div className="mt-20 flex flex-col md:flex-row justify-between items-center gap-10">
          <button
            onClick={() => navigate('/dashboard')}
            className="px-12 py-6 bg-[#4B87F8] text-white rounded-[2.5rem] font-black text-[11px] uppercase tracking-[0.4em] italic shadow-[20px_20px_0_0_#B0E0E6] hover:bg-[#FFD700] hover:text-[#4B87F8] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-5 group border-2 border-[#4B87F8]"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-2 transition-transform duration-500" />
            Back to Dashboard
          </button>

          <div className="flex items-center gap-6 px-10 py-5 bg-[#B0E0E6]/10 rounded-[2rem] border-2 border-[#4B87F8]/5">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-ping shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
              <span className="text-[10px] font-black text-[#4B87F8] uppercase tracking-[0.3em] italic">Active Sync</span>
            </div>
            <div className="w-[1px] h-4 bg-[#4B87F8]/20"></div>
            <span className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest italic tracking-tighter">Status: Connected</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Leaderboard;
