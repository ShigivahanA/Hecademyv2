import React from "react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from "recharts";
import { ShieldCheck, Target, Zap } from "lucide-react";

/**
 * DashboardChart Component - V.08_RADAR_REFINED
 * @description A high-fidelity Radar Chart optimized for dashboard integration.
 */
const DashboardChart = ({ data }) => {
  // Pre-process data
  const formattedData = Array.isArray(data) ? data.map((item) => ({
    subject: item.courseTitle.length > 10 ? item.courseTitle.slice(0, 10) + "…" : item.courseTitle,
    A: item.total ? Math.round((item.completed / item.total) * 100) : 0,
    fullTitle: item.courseTitle,
    progress: `${item.completed}/${item.total} Units`,
  })) : [];

  // Fallback for low nodal count (Radar needs 3+ points to look "proper")
  const displayData = formattedData.length < 3
    ? [...formattedData, { subject: '', A: 0 }, { subject: '', A: 0 }].slice(0, 3)
    : formattedData;

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const toolData = payload[0].payload;
      if (!toolData.fullTitle) return null;
      return (
        <div className="bg-white/95 backdrop-blur-xl border border-[#4B87F8]/10 p-4 rounded-2xl shadow-2xl border-t-2 border-t-[#4B87F8] animate-in zoom-in duration-300">
          <p className="text-[#4B87F8] text-[10px] font-black uppercase tracking-tight mb-2 leading-relaxed">
            {toolData.fullTitle}
          </p>
          <div className="flex justify-between items-center gap-4">
            <span className="text-[#4B87F8] text-lg font-black italic">{toolData.A}%</span>
            <span className="text-[#4B87F8]/40 text-[9px] font-black uppercase tracking-widest">{toolData.progress}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full min-h-[300px] flex flex-col relative group">

      {/* 📊 Radar Core */}
      <div className="flex-1 w-full relative z-10 flex items-center justify-center">
        {formattedData.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-3xl border-2 border-dashed border-[#4B87F8]/20 animate-spin-slow flex items-center justify-center">
              <ShieldCheck size={28} className="text-[#4B87F8]/10" />
            </div>
            <p className="text-[9px] font-black text-[#4B87F8]/30 uppercase tracking-[0.4em] italic">No Data Available</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="65%" data={displayData}>
              <PolarGrid stroke="rgba(75, 135, 248, 0.1)" strokeWidth={1} radialLines={true} />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: '#4B87F8', opacity: 0.5, fontSize: 8, fontWeight: 900, textTransform: 'uppercase' }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <defs>
                <linearGradient id="radarFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4B87F8" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#FFD700" stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <Radar
                name="Progress"
                dataKey="A"
                stroke="#4B87F8"
                strokeWidth={3}
                fill="url(#radarFill)"
                fillOpacity={0.4}
                animationDuration={2500}
                dot={{ r: 4, fill: '#FFD700', stroke: '#4B87F8', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#FFD700', stroke: '#fff', strokeWidth: 2 }}
              />
            </RadarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Progress Label */}
      <div className="mt-4 pt-4 border-t border-[#4B87F8]/10 flex items-center justify-between text-[8px] font-black text-[#4B87F8]/40 uppercase tracking-[0.3em] italic shrink-0">
        <div className="flex items-center gap-3">
          <Zap size={10} className="text-[#FFD700]" />
          <span>Total Courses: {formattedData.length}</span>
        </div>
        <p>Live Progress Status</p>
      </div>
    </div>
  );
};

export default DashboardChart;
