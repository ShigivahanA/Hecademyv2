import React, { useState, useContext, useEffect, useRef } from "react";
import axios from "axios";
import { AppContext } from "../../context/AppContext";
import { toast } from "../../context/ToastContext";
import { assets } from "../../assets/assets";
import {
  X,
  Target,
  Zap,
  Cpu,
  ChevronDown,
  TrendingUp,
  Search,
  Check
} from "lucide-react";

/**
 * CustomTacticalDropdown
 * @description A high-fidelity, searchable dropdown component for God Mode interfaces.
 */
const CustomTacticalDropdown = ({ label, options, placeholder, onSelect, icon: Icon, color = "#D84040" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt =>
    opt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative space-y-3" ref={dropdownRef}>
      <div className="flex items-center gap-2">
        {Icon && <Icon size={14} style={{ color }} />}
        <label className="text-[10px] font-black text-white/40 uppercase tracking-widest italic">{label}</label>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white font-bold text-xs flex items-center justify-between hover:bg-white/10 transition-all group"
      >
        <span className={isOpen ? "text-white/40" : "text-white"}>{placeholder}</span>
        <ChevronDown size={14} className={`transition-transform duration-500 ${isOpen ? "rotate-180 text-[#D84040]" : "text-white/20"}`} />
      </button>

      {isOpen && (
        <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-[#1D1616] border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-[110] overflow-hidden animate-in slide-in-from-top-2 duration-300">
          <div className="p-3 border-b border-white/5 bg-white/[0.02]">
            <div className="relative">
              <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" />
              <input
                type="text"
                placeholder="Search nodes..."
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-[10px] text-white focus:outline-none focus:border-[#D84040]/50 placeholder:text-white/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
            </div>
          </div>
          <div className="max-h-48 overflow-y-auto custom-scrollbar p-2">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt, i) => (
                <button
                  key={i}
                  className="w-full text-left px-4 py-3 rounded-xl text-[10px] font-bold text-white/60 hover:text-white hover:bg-[#D84040] transition-all flex items-center justify-between group/opt"
                  onClick={() => {
                    onSelect(opt);
                    setIsOpen(false);
                    setSearchTerm("");
                  }}
                >
                  {opt}
                  <Zap size={10} className="opacity-0 group-hover/opt:opacity-100 transition-opacity" />
                </button>
              ))
            ) : (
              <div className="py-8 text-center">
                <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em] italic">No Nodes Detected</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const PreferenceModal = ({ onClose }) => {
  const { backendUrl, getToken, setUserData, userData, fetchRecommendations } = useContext(AppContext);

  const [topics, setTopics] = useState([]);
  const [difficulty, setDifficulty] = useState("");
  const [goals, setGoals] = useState([]);

  const initialized = useRef(false);

  useEffect(() => {
    if (userData?.preferences && !initialized.current) {
      setTopics(userData.preferences.topics || []);
      setDifficulty(userData.preferences.difficulty || "");
      setGoals(userData.preferences.goals || []);
      initialized.current = true;
    }
  }, [userData]);

  const isUpdating =
    userData?.preferences?.topics?.length > 0 ||
    userData?.preferences?.difficulty ||
    userData?.preferences?.goals?.length > 0;

  const savePreferences = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.put(
        `${backendUrl}/api/user/preferences`,
        { topics, difficulty, goals },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success(isUpdating ? "Protocol: SYNC_COMPLETE" : "Protocol: INIT_SUCCESS");
        setUserData(data.user);
        await fetchRecommendations();
        onClose();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error("Protocol Error: " + err.message);
    }
  };

  const handleAdd = (value, list, setList) => {
    if (value && !list.includes(value)) {
      setList([...list, value]);
    }
  };

  const handleRemove = (value, setList) => {
    setList((prev) => prev.filter((item) => item !== value));
  };

  return (
    <div className="fixed inset-0 bg-[#1D1616]/80 backdrop-blur-md flex items-center justify-center z-[100] px-4 py-6 animate-in fade-in duration-300 font-sans">

      {/* 🔮 Background HUD Elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#D84040 1px, transparent 1px), linear-gradient(90deg, #D84040 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="bg-[#1D1616] border border-white/10 rounded-[2.5rem] w-full max-w-lg max-h-[90vh] relative overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.9)] flex flex-col animate-in zoom-in-95 duration-300">

        {/* Scanline Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D84040]/5 to-transparent w-full h-[10%] animate-scan pointer-events-none"></div>

        {/* 📟 Tactical Header */}
        <div className="p-6 md:p-8 border-b border-white/5 relative bg-white/[0.01] flex justify-between items-center shrink-0">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#D84040]">
              <X size={10} className="rotate-45" />
              <span className="text-[8px] font-black uppercase tracking-[0.4em] italic">CFG_PROTO_V.04</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black italic text-white uppercase tracking-tighter leading-none">
              Nodal_<span className="text-[#D84040]">Registry</span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 hover:text-white hover:bg-white/10 transition-all group"
          >
            <X size={20} className="group-hover:rotate-90 transition-transform duration-500" />
          </button>
        </div>

        {/* 🛰️ Form Content - Scrollable Center */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-10 space-y-10 relative z-10">

          {/* 🧩 Topics Node - Tactical Custom Dropdown */}
          <div className="space-y-5">
            <CustomTacticalDropdown
              label="Intelligence_Domains"
              icon={Cpu}
              options={assets.topics || []}
              placeholder="Link Research Node..."
              onSelect={(val) => handleAdd(val, topics, setTopics)}
            />

            {topics.length > 0 && (
              <div className="flex flex-wrap gap-2.5">
                {topics.map((topic, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl group animate-in zoom-in duration-300">
                    <span className="text-[10px] font-black text-white italic uppercase tracking-wider">{topic}</span>
                    <button
                      onClick={() => handleRemove(topic, setTopics)}
                      className="text-white/20 hover:text-[#D84040] transition-colors"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ⚡ Difficulty Node */}
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <TrendingUp size={14} className="text-blue-500" />
              <label className="text-[10px] font-black text-white/40 uppercase tracking-widest italic">Sync_Intensity</label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {['beginner', 'intermediate', 'advanced'].map((level) => (
                <button
                  key={level}
                  onClick={() => setDifficulty(level)}
                  className={`py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-black uppercase text-[9px] sm:text-[10px] tracking-[0.15em] border transition-all duration-500 relative overflow-hidden ${difficulty === level
                      ? 'bg-blue-600 text-white border-blue-400 shadow-[0_15px_30px_rgba(37,99,235,0.2)] scale-[1.02]'
                      : 'bg-white/5 text-white/30 border-white/10 hover:border-white/20'
                    }`}
                >
                  {level}
                  {difficulty === level && <Check size={10} className="absolute top-2 right-2 text-white/50" />}
                </button>
              ))}
            </div>
          </div>

          {/* 🎯 Goals Node - Tactical Custom Dropdown */}
          <div className="space-y-5">
            <CustomTacticalDropdown
              label="Mission_Objectives"
              icon={Target}
              color="#22C55E"
              options={assets.goals || []}
              placeholder="Set Nodal Objective..."
              onSelect={(val) => handleAdd(val, goals, setGoals)}
            />

            {goals.length > 0 && (
              <div className="flex flex-wrap gap-2.5">
                {goals.map((goal, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl group animate-in zoom-in duration-300">
                    <span className="text-[10px] font-black text-white italic uppercase tracking-wider">{goal}</span>
                    <button
                      onClick={() => handleRemove(goal, setGoals)}
                      className="text-white/20 hover:text-[#D84040] transition-colors"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 📟 Tactical Footer */}
        <div className="p-5 md:p-8 border-t border-white/5 bg-white/[0.01] flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
          <button
            onClick={onClose}
            className="w-full sm:flex-1 py-4 bg-white/5 text-white/30 border border-white/10 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:text-white hover:bg-white/10 transition-all font-sans order-2 sm:order-1"
          >
            Abort_Sequence
          </button>
          <button
            onClick={savePreferences}
            className="w-full sm:flex-[2] py-4 bg-[#D84040] text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-red-600 transition-all shadow-[0_20px_40px_rgba(216,64,64,0.3)] flex items-center justify-center gap-3 group active:scale-95 font-sans order-1 sm:order-2"
          >
            Commit_Changes <Zap size={14} className="group-hover:scale-125 transition-transform" />
          </button>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #D8404044; border-radius: 99px; }
        @keyframes scan { from { transform: translateY(-100%); } to { transform: translateY(1000%); } }
        .animate-scan { animation: scan 15s linear infinite; }
      `}</style>
    </div>
  );
};

export default PreferenceModal;

