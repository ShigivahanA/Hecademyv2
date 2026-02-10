import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import { toast } from "../../context/ToastContext";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import {
  Loader2,
  Activity,
  Cpu,
  ShieldCheck,
  Zap,
  Terminal,
  Calendar,
  Layers,
  ArrowRight,
  TrendingUp,
  BarChart3,
  Archive
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const COLORS = ["#4ADE80", "#FFD700", "#ef4444"]; // Green for Positive, Gold for Neutral, Red for Negative

const SentimentChart = () => {
  const { backendUrl, getToken } = useContext(AppContext);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSentimentData = async () => {
    try {
      setLoading(true);
      const token = await getToken();
      const res = await axios.get(
        `${backendUrl}/api/educator/feedback-sentiment`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.data.success) setData(res.data.sentimentStats);
      else toast.error("Sync failed");
    } catch (err) {
      toast.error("Failed to load review details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSentimentData();
  }, []);

  if (loading)
    return (
      <div className='min-h-screen flex items-center justify-center bg-[#B0E0E6]/10'>
        <div className='flex flex-col items-center gap-4'>
          <div className="w-12 h-12 border-4 border-[#4B87F8]/10 border-t-[#4B87F8] rounded-full animate-spin"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/40 italic">Reviewing feedback...</span>
        </div>
      </div>
    );

  return (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 max-w-7xl mx-auto space-y-8 md:space-y-12 bg-white'>

      {/* 🚀 Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#4B87F8]/10 border border-[#4B87F8]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Review Summary</span>
          </div>
          <div className="h-px flex-1 bg-[#4B87F8]/5"></div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-4 md:gap-6">
            <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#4B87F8] industrial-title">
              STUDENT <span className="text-[#FFD700]">REVIEWS</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full text-[#4ADE80]">
              <div className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse"></div>
              <span className="text-[9px] font-black uppercase tracking-widest">Live Updates</span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#4B87F8]/30 whitespace-nowrap">Total Reviewed: {data.length.toString().padStart(2, '0')}</span>
          </div>
        </div>
      </header>

      {/* Review Charts */}
      {data.length === 0 ? (
        <div className="p-24 text-center space-y-4 border-4 border-[#B0E0E6]/20 rounded-[3rem] bg-white">
          <BarChart3 size={40} className="mx-auto text-[#4B87F8]/10 animate-pulse" />
          <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[#4B87F8]/20 italic">No reviews found yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {data.map((course, i) => {
            const chartData = [
              { name: "Positive", value: course.positive },
              { name: "Neutral", value: course.neutral },
              { name: "Negative", value: course.negative },
            ];

            const total = course.positive + course.neutral + course.negative || 1;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group relative flex flex-col bg-white border-4 border-[#B0E0E6]/20 p-6 md:p-8 rounded-[2.5rem] md:rounded-[3rem] shadow-sm hover:shadow-xl hover:shadow-[#4B87F8]/5 transition-all duration-500 overflow-hidden"
              >
                {/* Header */}
                <div className="relative z-10 flex flex-col gap-1 mb-8">
                  <div className="flex items-center gap-2">
                    <Archive size={12} className="text-[#FFD700]" />
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/20 italic">Course Name</span>
                  </div>
                  <h3 className="text-lg font-black italic uppercase tracking-tighter text-[#4B87F8] group-hover:text-[#FFD700] transition-colors duration-500 line-clamp-2">
                    {course.courseTitle}
                  </h3>
                </div>

                {/* Chart Box */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-full h-64 md:h-72 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartData}
                          cx="50%"
                          cy="50%"
                          innerRadius="60%"
                          outerRadius="85%"
                          paddingAngle={5}
                          dataKey="value"
                          stroke="rgba(255,255,255,0.8)"
                          strokeWidth={2}
                        >
                          {chartData.map((_, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index]}
                              className="hover:opacity-80 transition-opacity cursor-pointer focus:outline-none"
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#4B87F8',
                            border: 'none',
                            borderRadius: '16px',
                            padding: '12px 16px',
                            boxShadow: '0 10px 15px -3px rgba(75, 135, 248, 0.2)'
                          }}
                          itemStyle={{ color: '#fff', fontSize: '10px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                          labelStyle={{ display: 'none' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>

                    {/* Center Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#4B87F8]/20">Feeling</span>
                      <span className={`text-2xl font-black italic uppercase tracking-tighter ${course.satisfaction === "Positive" ? "text-[#4ADE80]" : course.satisfaction === "Negative" ? "text-red-500" : "text-[#FFD700]"
                        }`}>
                        {course.satisfaction || "N/A"}
                      </span>
                    </div>
                  </div>

                  {/* Key */}
                  <div className="w-full grid grid-cols-3 gap-3 mt-8">
                    {chartData.map((entry, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-1">
                        <div
                          className="w-full h-1 rounded-full mb-2"
                          style={{ backgroundColor: COLORS[idx], opacity: 0.2 }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{ backgroundColor: COLORS[idx], width: `${(entry.value / total) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-[8px] font-black uppercase tracking-widest text-[#4B87F8]/30">{entry.name}</span>
                        <span className="text-[11px] font-black text-[#4B87F8]">{((entry.value / total) * 100).toFixed(0)}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div className="relative z-10 pt-8 mt-8 border-t border-[#4B87F8]/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={12} className="text-[#4ADE80]" />
                    <span className="text-[8px] font-black uppercase tracking-widest text-[#4B87F8]/20">Status: Reviewed</span>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-[#4B87F8]/10 animate-pulse"></div>
                </div>

                {/* Background Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,#B0E0E655,transparent)] rounded-full"></div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Style Overlays */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(75, 135, 248, 0.1); border-radius: 99px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 215, 0, 0.2); }
      `}</style>
    </div>
  );
};

export default SentimentChart;
