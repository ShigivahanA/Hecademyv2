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
    subject: item.courseTitle.length > 8 ? item.courseTitle.slice(0, 8) + "…" : item.courseTitle,
    A: item.total ? Math.round((item.completed / item.total) * 100) : 0,
    fullTitle: item.courseTitle,
    nodes: `${item.completed}/${item.total}`,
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
        <div className="bg-[#1D1616]/95 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl border-t-2 border-t-[#D84040] animate-in zoom-in duration-300">
          <p className="text-white text-[10px] font-black uppercase tracking-tight mb-2 leading-relaxed">
            {toolData.fullTitle}
          </p>
          <div className="flex justify-between items-center gap-4">
            <span className="text-[#D84040] text-lg font-black italic">{toolData.A}%</span>
            <span className="text-white/40 text-[9px] font-black uppercase tracking-widest">{toolData.nodes}</span>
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
            <div className="w-16 h-16 rounded-full border border-dashed border-[#D84040]/20 animate-spin-slow flex items-center justify-center">
              <ShieldCheck size={24} className="text-white/10" />
            </div>
            <p className="text-[8px] font-black text-white/20 uppercase tracking-[0.4em] italic">Awaiting_Input...</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="65%" data={displayData}>
              <PolarGrid stroke="rgba(255,255,255,0.05)" strokeWidth={1} radialLines={true} />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 9, fontWeight: 900, textTransform: 'uppercase' }}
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
                  <stop offset="5%" stopColor="#D84040" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#1D1616" stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <Radar
                name="Synchronization"
                dataKey="A"
                stroke="#D84040"
                strokeWidth={2}
                fill="url(#radarFill)"
                fillOpacity={0.5}
                animationDuration={2000}
                dot={{ r: 3, fill: '#D84040', stroke: '#fff', strokeWidth: 1.5 }}
              />
            </RadarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* 🧭 Micro Stats Footer */}
      <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-[8px] font-black text-white/20 uppercase tracking-[0.3em] italic shrink-0">
        <div className="flex items-center gap-3">
          <Zap size={10} className="text-[#D84040]" />
          <span>Active_Nodes: {formattedData.length}</span>
        </div>
        <p>Sync_Verified</p>
      </div>
    </div>
  );
};

export default DashboardChart;
