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

const COLORS = ["#22c55e", "#eab308", "#D84040"]; // premium industrial palette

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
      else toast.error("Intelligence synchronization failed");
    } catch (err) {
      toast.error("Error accessing sentiment logs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSentimentData();
  }, []);

  if (loading)
    return (
      <div className='min-h-screen flex items-center justify-center bg-[#F5F5F7]'>
        <div className='flex flex-col items-center gap-4'>
          <div className="w-12 h-12 border-4 border-[#D84040]/10 border-t-[#D84040] rounded-full animate-spin"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black/20 italic">Synchronizing_Intelligence...</span>
        </div>
      </div>
    );

  return (
    <div className='min-h-screen p-4 md:p-12 lg:p-16 max-w-7xl mx-auto space-y-8 md:space-y-12'>

      {/* 🚀 Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#D84040]/10 border border-[#D84040]/20 rounded-md">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#D84040]">Intelligence_Display</span>
          </div>
          <div className="h-px flex-1 bg-black/5"></div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-4 md:gap-6">
            <h1 className="text-2xl md:text-5xl font-black italic uppercase tracking-tighter text-[#1D1616] industrial-title">
              Analytical_Terminal
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[9px] font-black uppercase tracking-widest text-green-600">Real-time Stream</span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-black/30 whitespace-nowrap">Archives_Computed: {data.length.toString().padStart(2, '0')}</span>
          </div>
        </div>
      </header>

      {/* 📟 Intelligence Stream: Sentiment Graphs */}
      {data.length === 0 ? (
        <div className="p-24 text-center space-y-4 border border-black/5 rounded-[2.5rem] bg-white/40">
          <BarChart3 size={40} className="mx-auto text-black/10 animate-pulse" />
          <p className="text-[11px] font-black uppercase tracking-[0.5em] text-black/20 italic">No_Data_Packets_Found</p>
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
                className="group relative flex flex-col bg-white border border-black/5 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-sm hover:shadow-xl hover:shadow-[#D84040]/5 transition-all duration-500 overflow-hidden"
              >
                {/* Unit Header */}
                <div className="relative z-10 flex flex-col gap-1 mb-8">
                  <div className="flex items-center gap-2">
                    <Archive size={12} className="text-[#D84040]" />
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] text-black/20 italic">Intelligence_Unit</span>
                  </div>
                  <h3 className="text-lg font-black italic uppercase tracking-tighter text-[#1D1616] group-hover:text-[#D84040] transition-colors duration-500 line-clamp-2">
                    {course.courseTitle}
                  </h3>
                </div>

                {/* Tactical Chart Container */}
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
                            backgroundColor: '#1D1616',
                            border: 'none',
                            borderRadius: '16px',
                            padding: '12px 16px',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                          }}
                          itemStyle={{ color: '#fff', fontSize: '10px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                          labelStyle={{ display: 'none' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>

                    {/* Center Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-black/20">Satisfaction</span>
                      <span className={`text-2xl font-black italic uppercase tracking-tighter ${course.satisfaction === "Positive" ? "text-green-500" : course.satisfaction === "Negative" ? "text-[#D84040]" : "text-yellow-500"
                        }`}>
                        {course.satisfaction || "N/A"}
                      </span>
                    </div>
                  </div>

                  {/* Tactical Legend */}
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
                        <span className="text-[8px] font-black uppercase tracking-widest text-black/30">{entry.name}</span>
                        <span className="text-[11px] font-black text-[#1D1616]">{((entry.value / total) * 100).toFixed(0)}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Trace */}
                <div className="relative z-10 pt-8 mt-8 border-t border-black/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={12} className="text-green-500" />
                    <span className="text-[8px] font-black uppercase tracking-widest text-black/20">Operational_Sync: Synchronized</span>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-[#1D1616]/5"></div>
                </div>

                {/* Background Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,#D8404005,transparent)] rounded-full"></div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* 🚀 Tactical Overlay Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.05); border-radius: 99px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(216,64,64,0.1); }
      `}</style>
    </div>
  );
};

export default SentimentChart;

