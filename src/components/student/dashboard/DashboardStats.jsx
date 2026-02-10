import React from "react";
import { Layout, Activity, Award, Target } from "lucide-react";

const DashboardStats = ({ stats }) => {
  const cards = [
    {
      label: "Enrolled Courses",
      value: stats.totalCourses || 0,
      icon: <Layout className="w-5 h-5" />,
      color: "#4B87F8",
      bgColor: "bg-[#4B87F8]/5",
    },
    {
      label: "Course Progress",
      value: `${stats.completedCourses || 0} Finished`,
      icon: <Activity className="w-5 h-5" />,
      color: "#FFD700",
      bgColor: "bg-[#FFD700]/5",
    },
    {
      label: "My Certificates",
      value: stats.totalCerts || 0,
      icon: <Award className="w-5 h-5" />,
      color: "#4ADE80",
      bgColor: "bg-green-50",
    },
    {
      label: "Total Lectures",
      value: stats.totalLectures || 0,
      icon: <Target className="w-5 h-5" />,
      color: "#B0E0E6",
      bgColor: "bg-[#B0E0E6]/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`relative overflow-hidden group p-8 rounded-[2.5rem] bg-white border-2 border-[#4B87F8]/5 shadow-sm hover:shadow-[10px_10px_0_0_#4B87F805] hover:border-[#4B87F8]/20 transition-all duration-500`}
        >
          <div className="flex justify-between items-start mb-6">
            <div className={`p-4 rounded-2xl ${card.bgColor}`} style={{ color: card.color }}>
              {card.icon}
            </div>
            <div className="flex gap-1 opacity-20 group-hover:opacity-40 transition-opacity">
              <div className="w-1 h-1 rounded-full bg-[#4B87F8]"></div>
              <div className="w-1 h-1 rounded-full bg-[#FFD700]"></div>
            </div>
          </div>
          <p className="text-[10px] font-black text-[#4B87F8]/30 uppercase tracking-[0.2em] italic mb-1">{card.label}</p>
          <h3 className="text-3xl font-black italic text-[#4B87F8] uppercase tracking-tighter">{card.value}</h3>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
