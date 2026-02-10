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
const CustomTacticalDropdown = ({ label, options, placeholder, onSelect, icon: Icon, color = "#4B87F8" }) => {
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
        <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest italic">{label}</label>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-[#B0E0E6]/10 border border-[#4B87F8]/10 p-4 rounded-xl text-[#4B87F8] font-bold text-xs flex items-center justify-between hover:bg-[#B0E0E6]/20 transition-all group"
      >
        <span className={isOpen ? "text-[#4B87F8]/40" : "text-[#4B87F8]"}>{placeholder}</span>
        <ChevronDown size={14} className={`transition-transform duration-500 ${isOpen ? "rotate-180 text-[#FFD700]" : "text-[#4B87F8]/20"}`} />
      </button>

      {isOpen && (
        <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white border border-[#4B87F8]/10 rounded-2xl shadow-[0_20px_50px_rgba(75,135,248,0.1)] z-[110] overflow-hidden animate-in slide-in-from-top-2 duration-300">
          <div className="p-3 border-b border-[#4B87F8]/5 bg-[#B0E0E6]/5">
            <div className="relative">
              <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4B87F8]/20" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-white border border-[#4B87F8]/10 rounded-lg py-2 pl-9 pr-4 text-[10px] text-[#4B87F8] focus:outline-none focus:border-[#4B87F8]/50 placeholder:text-[#4B87F8]/20"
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
                  className="w-full text-left px-4 py-3 rounded-xl text-[10px] font-bold text-[#4B87F8]/60 hover:text-white hover:bg-[#4B87F8] transition-all flex items-center justify-between group/opt"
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
                <p className="text-[9px] font-black text-[#4B87F8]/20 uppercase tracking-[0.3em] italic">No results found</p>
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
        toast.success(isUpdating ? "Preferences Saved" : "Account Setup Complete");
        setUserData(data.user);
        await fetchRecommendations();
        onClose();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error("Error: " + err.message);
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
    <div className="fixed inset-0 bg-[#B0E0E6]/60 backdrop-blur-md flex items-center justify-center z-[100] px-4 py-6 animate-in fade-in duration-300 font-sans">

      {/* 🔮 Background HUD Elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#4B87F8 1px, transparent 1px), linear-gradient(90deg, #4B87F8 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="bg-white border border-[#4B87F8]/10 rounded-[2.5rem] w-full max-w-lg max-h-[90vh] relative overflow-hidden shadow-[0_40px_80px_rgba(75,135,248,0.1)] flex flex-col animate-in zoom-in-95 duration-300">

        {/* Scanline Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#4B87F8]/5 to-transparent w-full h-[10%] animate-scan pointer-events-none"></div>

        {/* 📟 Tactical Header */}
        <div className="p-6 md:p-8 border-b border-[#4B87F8]/5 relative bg-[#B0E0E6]/5 flex justify-between items-center shrink-0">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#4B87F8]">
              <X size={10} className="rotate-45" />
              <span className="text-[8px] font-black uppercase tracking-[0.4em] italic">User Preferences</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black italic text-[#4B87F8] uppercase tracking-tighter leading-none">
              Tell us about <span className="text-[#FFD700]">Yourself</span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-11 h-11 rounded-2xl bg-[#4B87F8]/5 border border-[#4B87F8]/10 flex items-center justify-center text-[#4B87F8]/20 hover:text-[#4B87F8] hover:bg-[#4B87F8]/10 transition-all group"
          >
            <X size={20} className="group-hover:rotate-90 transition-transform duration-500" />
          </button>
        </div>

        {/* 🛰️ Form Content - Scrollable Center */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-10 space-y-10 relative z-10">

          {/* 🧩 Topics Node - Tactical Custom Dropdown */}
          <div className="space-y-5">
            <CustomTacticalDropdown
              label="Interests"
              icon={Cpu}
              options={assets.topics || []}
              placeholder="Choose what you want to learn..."
              onSelect={(val) => handleAdd(val, topics, setTopics)}
            />

            {topics.length > 0 && (
              <div className="flex flex-wrap gap-2.5">
                {topics.map((topic, i) => (
                  <div key={i} className="flex items-center gap-3 bg-[#B0E0E6]/10 border border-[#4B87F8]/10 px-4 py-2 rounded-xl group animate-in zoom-in duration-300">
                    <span className="text-[10px] font-black text-[#4B87F8] italic uppercase tracking-wider">{topic}</span>
                    <button
                      onClick={() => handleRemove(topic, setTopics)}
                      className="text-[#4B87F8]/20 hover:text-[#FFD700] transition-colors"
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
              <TrendingUp size={14} className="text-[#4B87F8]" />
              <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-widest italic">Difficulty Level</label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {['beginner', 'intermediate', 'advanced'].map((level) => (
                <button
                  key={level}
                  onClick={() => setDifficulty(level)}
                  className={`py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-black uppercase text-[9px] sm:text-[10px] tracking-[0.15em] border transition-all duration-500 relative overflow-hidden ${difficulty === level
                    ? 'bg-[#4B87F8] text-white border-[#4B87F8] shadow-[0_15px_30px_rgba(75,135,248,0.2)] scale-[1.02]'
                    : 'bg-[#B0E0E6]/10 text-[#4B87F8]/40 border-[#4B87F8]/10 hover:border-[#4B87F8]/30'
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
              label="Learning Goals"
              icon={Target}
              color="#FFD700"
              options={assets.goals || []}
              placeholder="Select your goals..."
              onSelect={(val) => handleAdd(val, goals, setGoals)}
            />

            {goals.length > 0 && (
              <div className="flex flex-wrap gap-2.5">
                {goals.map((goal, i) => (
                  <div key={i} className="flex items-center gap-3 bg-[#B0E0E6]/10 border border-[#4B87F8]/10 px-4 py-2 rounded-xl group animate-in zoom-in duration-300">
                    <span className="text-[10px] font-black text-[#4B87F8] italic uppercase tracking-wider">{goal}</span>
                    <button
                      onClick={() => handleRemove(goal, setGoals)}
                      className="text-[#4B87F8]/20 hover:text-[#FFD700] transition-colors"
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
        <div className="p-5 md:p-8 border-t border-[#4B87F8]/5 bg-[#B0E0E6]/5 flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
          <button
            onClick={onClose}
            className="w-full sm:flex-1 py-4 bg-[#B0E0E6]/20 text-[#4B87F8]/40 border border-[#4B87F8]/10 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:text-[#4B87F8] hover:bg-[#B0E0E6]/30 transition-all font-sans order-2 sm:order-1"
          >
            Cancel
          </button>
          <button
            onClick={savePreferences}
            className="w-full sm:flex-[2] py-4 bg-[#4B87F8] text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all shadow-[0_20px_40px_rgba(75,135,248,0.2)] flex items-center justify-center gap-3 group active:scale-95 font-sans order-1 sm:order-2"
          >
            Save Preferences <Zap size={14} className="group-hover:scale-125 transition-transform" />
          </button>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #4B87F844; border-radius: 99px; }
        @keyframes scan { from { transform: translateY(-100%); } to { transform: translateY(1000%); } }
        .animate-scan { animation: scan 15s linear infinite; }
      `}</style>
    </div>
  );
};

export default PreferenceModal;

