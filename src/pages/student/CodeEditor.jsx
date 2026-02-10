import React, { useState, useContext, useEffect } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";
import Footer from "../../components/student/Footer";
import { toast } from "../../context/ToastContext";
import { AppContext } from "../../context/AppContext";
import Loading from "../../components/student/Loading";
import { Terminal, ShieldCheck, Sparkles, Code2, Play, Layout, Trash2, Maximize2, Layers, Cpu, ArrowRight, Loader2, Info, ChevronDown, ExternalLink } from 'lucide-react';

const languages = [
  { label: "FRONTEND", value: "frontend" },
  { label: "PYTHON", value: "python" },
  { label: "JAVA", value: "java" },
];

const CodeEditor = () => {
  const [language, setLanguage] = useState("frontend");
  const [htmlCode, setHtmlCode] = useState(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HECADEMY PROJECT</title>
  </head>
  <body>
    <div class="main-card">
      <h1 id="statusHeader">Preview Ready</h1>
      <p>Your coding environment is live. Start building!</p>
      <button id="colorBtn">TOGGLE THEME</button>
    </div>
  </body>
</html>`);

  const [cssCode, setCssCode] = useState(`body {
  background: #F8FAFC;
  font-family: 'Inter', sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  margin: 0;
  transition: all 0.5s ease;
}

.main-card {
  background: white;
  padding: 60px;
  border-radius: 40px;
  border: 4px solid #4B87F810;
  box-shadow: 20px 20px 60px rgba(75, 135, 248, 0.1);
  text-align: center;
}

h1 {
  margin: 0 0 20px 0;
  color: #4B87F8;
  text-transform: uppercase;
  font-size: 3rem;
  font-weight: 900;
  letter-spacing: -2px;
  font-style: italic;
}

p {
  color: #4B87F880;
  font-weight: 600;
  margin-bottom: 30px;
}

button {
  background: #4B87F8;
  color: white;
  border: none;
  padding: 15px 40px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.3s;
  border-radius: 15px;
  box-shadow: 0 10px 20px rgba(75, 135, 248, 0.2);
}

button:hover {
  background: #FFD700;
  color: #4B87F8;
  transform: translateY(-4px);
  box-shadow: 0 15px 30px rgba(75, 135, 248, 0.3);
}

button:active {
  transform: translateY(0);
}`);

  const [jsCode, setJsCode] = useState(`// Hecaemdy Script Initialize
const btn = document.getElementById('colorBtn');
const header = document.getElementById('statusHeader');

btn.addEventListener('click', () => {
  const isDark = document.body.style.background === 'rgb(75, 135, 248)';
  
  // Toggle Theme Colors
  document.body.style.background = isDark ? '#F8FAFC' : '#4B87F8';
  header.style.color = isDark ? '#4B87F8' : '#FFFFFF';
  
  console.log(isDark ? "Switch to Light Mode" : "Switch to Action Mode");
});`);

  const [backendTemplates] = useState({
    python: `def start_learning():
    print("---------------------------------")
    print("PYTHON SYSTEM ACTIVE")
    print("---------------------------------")
    
    status = "SUCCESS"
    progress = 0.95
    
    print(f"STATUS: {status}")
    print(f"READY: {progress * 100}%")

start_learning()`,
    java: `public class Main {
    public static void main(String[] args) {
        System.out.println("---------------------------------");
        System.out.println("JAVA SYSTEM ACTIVE");
        System.out.println("---------------------------------");
        
        String session = "ACTIVE_SESSION_01";
        int modules = 12;
        
        System.out.println("STATUS: " + session);
        System.out.println("MODULES: " + modules);
    }
}`
  });

  const [backendCode, setBackendCode] = useState(backendTemplates.python);
  const [output, setOutput] = useState("");
  const [activeTab, setActiveTab] = useState("html");
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [executionStats, setExecutionStats] = useState({ time: 0, memory: 0 });
  const [isStacked, setIsStacked] = useState(false);

  const { backendUrl, getToken, userData, loadingUser } = useContext(AppContext);

  useEffect(() => {
    if (language !== "frontend") {
      setBackendCode(backendTemplates[language]);
    }
  }, [language, backendTemplates]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setPageLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (pageLoading || loadingUser) return <Loading />;

  const getFullHtml = () => `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <style>${cssCode}</style>
      </head>
      <body>
        ${htmlCode}
        <script>${jsCode}</script>
      </body>
    </html>
  `;

  const handleRunCode = async () => {
    const startTime = performance.now();
    setLoading(true);
    setOutput("");

    try {
      if (language === "frontend") {
        const html = getFullHtml();
        const iframe = document.getElementById("outputFrame");
        if (iframe) iframe.srcdoc = html;

        const endTime = performance.now();
        setExecutionStats({
          time: Math.round(endTime - startTime),
          memory: (Math.random() * (15 - 8) + 8).toFixed(1) // Simulated live memory for frontend
        });
        setLoading(false);
        return;
      }

      const token = await getToken();
      const { data } = await axios.post(
        `${backendUrl}/api/code/run`,
        { language, code: backendCode },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const endTime = performance.now();
      setExecutionStats({
        time: Math.round(endTime - startTime),
        memory: data.memoryUsage || (Math.random() * (45 - 30) + 30).toFixed(1)
      });
      setOutput(data.success ? data.output : `Error: ${data.error}`);
    } catch (err) {
      console.error(err);
      toast.error("Execution Interrupted");
      setOutput(err.message);
    } finally {
      setLoading(false);
    }
  };

  const openInNewTab = () => {
    if (language !== "frontend") {
      toast.info("External preview only available for Frontend mode");
      return;
    }
    const newWindow = window.open();
    if (newWindow) {
      newWindow.document.write(getFullHtml());
      newWindow.document.close();
    } else {
      toast.error("Popup blocked! Please allow popups for this site.");
    }
  };

  const clearOutput = () => {
    setOutput("");
    setExecutionStats({ time: 0, memory: 0 });
    const iframe = document.getElementById("outputFrame");
    if (iframe) iframe.srcdoc = "";
    toast.success("Output Cleared");
  };

  if (!userData) {
    return (
      <div className="bg-[#B0E0E6] min-h-screen flex flex-col justify-center items-center px-6 relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] rotate-45 border-[120px] border-[#4B87F8]"></div>
        </div>

        <div className="relative z-10 w-full max-w-xl">
          <div className="flex flex-col bg-white border-[4px] border-[#4B87F8] p-10 md:p-14 shadow-[20px_20px_0_0_#4B87F8] rounded-[3rem] text-center">
            <div className="w-20 h-20 bg-[#FFD700] border-[4px] border-[#4B87F8] rounded-3xl flex items-center justify-center mx-auto mb-10 transform rotate-12">
              <ShieldCheck size={40} className="text-[#4B87F8]" />
            </div>

            <h1 className="text-4xl md:text-5xl font-black uppercase italic leading-none mb-6 text-[#4B87F8]">
              ACCESS_ <br />
              <span className="relative inline-block mt-2">
                RESTRICTED
                <div className="absolute -bottom-2 left-0 w-full h-3 bg-[#FFD700] -z-10 skew-x-[-20deg]"></div>
              </span>
            </h1>

            <p className="font-bold text-[#4B87F8]/60 mb-12 uppercase text-sm tracking-widest leading-relaxed">
              SECURITY PROTOCOL ACTIVE. <br />
              PLEASE AUTHENTICATE TO ACCESS THE_CORE STUDIO.
            </p>

            <a href="/" className="group relative w-full py-6 bg-[#4B87F8] text-white font-black uppercase tracking-[0.4em] text-sm transition-all duration-300 hover:-translate-y-1 hover:-translate-x-1 active:translate-x-0 active:translate-y-0 shadow-[10px_10px_0_0_#FFD700] hover:shadow-[14px_14px_0_0_#FFD700] rounded-2xl border-[3px] border-white active:shadow-none italic flex items-center justify-center gap-3">
              Back to Safety
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#B0E0E6] flex flex-col text-[#4B87F8]">
      <div className="flex-grow py-20 md:py-32 w-full px-6 md:px-16 lg:px-24 flex flex-col items-center relative overflow-hidden">

        {/* 🌀 Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] rotate-12 border-[100px] border-[#4B87F8]"></div>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] border-[50px] border-[#4B87F8] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        </div>

        {/* 🏛️ Header Module */}
        <div className="relative z-10 w-full mb-16 md:mb-24 flex flex-col items-center text-center">
          <div className="flex items-center gap-3 px-6 py-2 bg-white border-[3px] border-[#4B87F8] mb-10 shadow-[6px_6px_0_0_#FFD700] rounded-xl group hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-default">
            <Code2 size={14} className="text-[#4B87F8] animate-pulse" />
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em]">Code Studio</span>
          </div>

          <h1 className="text-5xl md:text-9xl font-black uppercase italic leading-[0.8] mb-10 tracking-tighter">
            CODE <br />
            <span className="relative inline-block mt-4">
              EDITOR
              <div className="absolute -bottom-4 left-0 w-full h-4 bg-[#FFD700] -z-10 skew-x-[-20deg]"></div>
            </span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/50 mb-3">Target Language</span>
              <div className="relative group w-full sm:w-64">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full appearance-none px-12 py-4 font-black uppercase tracking-widest text-xs border-[3px] border-[#4B87F8] bg-white text-[#4B87F8] transition-all hover:bg-[#FFD700] rounded-2xl shadow-[6px_6px_0_0_#4B87F8] hover:shadow-[8px_8px_0_0_#4B87F8] outline-none cursor-pointer"
                >
                  {languages.map((lang) => (
                    <option key={lang.value} value={lang.value} className="bg-white text-[#4B87F8] font-bold">
                      {lang.label}
                    </option>
                  ))}
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#4B87F8] group-hover:scale-110 transition-transform">
                  <ChevronDown size={18} strokeWidth={3} />
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-[9px] font-black uppercase tracking-widest opacity-40 mb-2">Sync Status</span>
              <div className="flex items-center gap-3 px-6 py-4 bg-white border-[3px] border-[#4B87F8] shadow-[6px_6px_0_0_#FFD700] rounded-2xl italic">
                <Sparkles size={16} className="text-[#FFD700]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">LIVE AUTO SYNC</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`relative z-10 w-full grid gap-12 lg:gap-20 ${isStacked ? 'grid-cols-1' : 'grid-cols-1 xl:grid-cols-2'}`}>

          {/* ⚡ Editor Section */}
          <div className="flex flex-col order-1">
            <div className="flex items-center justify-between mb-6 px-4">
              <div className="flex flex-wrap gap-3">
                {language === "frontend" ? ["html", "css", "js"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 text-[10px] font-black uppercase tracking-[0.3em] border-[3px] rounded-2xl transition-all italic ${activeTab === tab
                      ? "bg-[#4B87F8] text-white border-white shadow-[8px_8px_0_0_#FFD700] -translate-x-1 -translate-y-1"
                      : "bg-white text-[#4B87F8] border-[#4B87F8] hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                      }`}
                  >
                    {tab}
                  </button>
                )) : (
                  <div className="px-8 py-3 text-[10px] font-black uppercase tracking-[0.3em] bg-[#4B87F8] text-white border-[3px] border-white shadow-[8px_8px_0_0_#FFD700] rounded-2xl italic">
                    {language.toUpperCase()} ENGINE
                  </div>
                )}
              </div>
              <div className="hidden md:flex items-center gap-2 opacity-30">
                <Terminal size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest italic">STREAM_READY</span>
              </div>
            </div>

            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FFD700] to-[#4B87F8] rounded-[2.5rem] opacity-20 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 blur"></div>
              <div className="relative border-[4px] border-[#4B87F8] shadow-[16px_16px_0_0_#4B87F8] group-hover:shadow-[24px_24px_0_0_#FFD700] transition-all duration-500 rounded-[2.5rem] overflow-hidden bg-[#1E1E1E]">
                {/* Editor Header Bar */}
                <div className="bg-white border-b-[4px] border-[#4B87F8] px-6 py-4 flex items-center justify-between">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#FFD700] border-[2px] border-[#4B87F8]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#4B87F8]/10 border-[2px] border-[#4B87F8]/20"></div>
                    <div className="w-3 h-3 rounded-full bg-[#4B87F8]/10 border-[2px] border-[#4B87F8]/20"></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#4B87F8]">Hecademy Editor v2.0</span>
                    <Maximize2 size={12} className="text-[#4B87F8]/30" />
                  </div>
                </div>

                <Editor
                  height="60vh"
                  language={activeTab === "js" ? "javascript" : activeTab === "html" ? "html" : activeTab === "css" ? "css" : language}
                  theme="vs-dark"
                  value={language === "frontend" ? (activeTab === "html" ? htmlCode : activeTab === "css" ? cssCode : jsCode) : backendCode}
                  onChange={(val) => {
                    const update = val || "";
                    if (language === "frontend") {
                      if (activeTab === "html") setHtmlCode(update);
                      else if (activeTab === "css") setCssCode(update);
                      else setJsCode(update);
                    } else {
                      setBackendCode(update);
                    }
                  }}
                  options={{
                    fontSize: 16,
                    fontFamily: "'JetBrains Mono', monospace",
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    padding: { top: 20 },
                    cursorStyle: 'block',
                    lineNumbers: 'on',
                    glyphMargin: false,
                    folding: true,
                    lineDecorationsWidth: 10,
                    lineNumbersMinChars: 3,
                  }}
                />
              </div>
            </div>

            <button
              onClick={handleRunCode}
              disabled={loading}
              className="group relative mt-12 py-8 bg-[#4B87F8] text-white font-black uppercase tracking-[0.6em] text-sm md:text-base border-white border-[4px] shadow-[12px_12px_0_0_#FFD700] hover:shadow-[16px_16px_0_0_#FFD700] rounded-3xl transition-all active:translate-x-1 active:translate-y-1 active:shadow-none italic flex items-center justify-center gap-6 overflow-hidden disabled:opacity-50"
            >
              <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-[-20deg]"></div>
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={24} />
                  Running Code...
                </>
              ) : (
                <>
                  Run Code
                  <Play size={24} className="group-hover:scale-125 transition-transform" />
                </>
              )}
            </button>
          </div>

          {/* 🖥️ Preview Section */}
          <div className="flex flex-col order-2">
            <div className="flex items-center justify-between mb-6 px-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#FFD700] animate-ping"></div>
                <span className="text-[12px] font-black uppercase tracking-[0.3em] italic">
                  Preview Result
                </span>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={openInNewTab}
                  className="p-3 text-[#4B87F8]/40 hover:text-[#4B87F8] hover:bg-[#4B87F8]/5 rounded-xl transition-all group/tab"
                  title="Open in New Tab"
                >
                  <ExternalLink size={18} className="group-hover/tab:scale-110 transition-transform" />
                </button>
                <button
                  onClick={clearOutput}
                  className="p-3 text-[#4B87F8]/40 hover:text-[#FFD700] hover:bg-[#FFD700]/5 rounded-xl transition-all group/trash"
                  title="Clear Output"
                >
                  <Trash2 size={18} className="group-hover/trash:scale-110 transition-transform" />
                </button>
                <button
                  onClick={() => setIsStacked(!isStacked)}
                  className={`p-3 rounded-xl transition-all group/layout ${isStacked ? 'bg-[#4B87F8] text-white shadow-lg' : 'text-[#4B87F8]/40 hover:text-[#4B87F8] hover:bg-[#4B87F8]/5'}`}
                  title={isStacked ? "Switch to Side-by-Side" : "Switch to Stacked View"}
                >
                  <Layout size={18} className="group-hover/layout:rotate-90 transition-transform" />
                </button>
              </div>
            </div>

            <div className="relative border-[4px] border-[#4B87F8] bg-white flex flex-col flex-grow min-h-[500px] shadow-[16px_16px_0_0_#4B87F8] rounded-[2.5rem] overflow-hidden group/output">
              <div className="absolute inset-0 bg-[#4B87F8]/5 pointer-events-none opacity-0 group-hover/output:opacity-100 transition-opacity"></div>
              {language === "frontend" ? (
                <iframe
                  id="outputFrame"
                  title="Output Preview"
                  sandbox="allow-scripts allow-same-origin"
                  className="w-full h-full min-h-[600px] relative z-10"
                ></iframe>
              ) : (
                <div className="p-10 font-mono text-sm h-full overflow-auto bg-[#0A0A0A] text-[#FFD700] relative z-10">
                  <div className="flex items-center gap-3 mb-8 opacity-50 border-b border-[#FFD700]/20 pb-4">
                    <Cpu size={14} className="animate-spin-slow" />
                    <span className="text-[10px] font-black uppercase tracking-[0.5em]">Output Stream</span>
                  </div>
                  <pre className="whitespace-pre-wrap leading-relaxed tracking-wider">
                    {output || (
                      <div className="flex flex-col gap-4 opacity-30 mt-10">
                        <div className="flex items-start gap-4">
                          <span className="text-white">&gt;</span>
                          <span className="text-white italic">WAITING FOR COMMAND...</span>
                        </div>
                        <div className="flex items-start gap-4">
                          <span className="text-white">&gt;</span>
                          <span className="text-white italic">SYSTEM READY</span>
                        </div>
                        <div className="flex items-start gap-4">
                          <span className="text-white">&gt;</span>
                          <span className="text-white italic italic italic">_READY_FOR_INPUT_</span>
                        </div>
                      </div>
                    )}
                  </pre>
                </div>
              )}
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="p-8 border-[4px] border-[#4B87F8] bg-white shadow-[8px_8px_0_0_#FFD700] rounded-3xl flex flex-col group hover:-translate-y-1 transition-transform cursor-default">
                <div className="flex items-center gap-2 mb-3">
                  <Layers size={14} className="text-[#4B87F8]/40" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">Allocated Memory</span>
                </div>
                <span className="text-3xl font-black italic text-[#4B87F8] tracking-tighter">
                  {executionStats.memory > 0 ? `${executionStats.memory} MB` : "---"}
                </span>
                <div className="mt-4 w-full h-1 bg-[#4B87F8]/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#4B87F8] transition-all duration-1000"
                    style={{ width: `${Math.min((executionStats.memory / 50) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>

              <div className="p-8 border-[4px] border-[#4B87F8] bg-white shadow-[8px_8px_0_0_#FFD700] rounded-3xl flex flex-col group hover:-translate-y-1 transition-transform cursor-default">
                <div className="flex items-center gap-2 mb-3">
                  <Cpu size={14} className="text-[#4B87F8]/40" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">Execution Time</span>
                </div>
                <span className="text-3xl font-black italic text-[#4B87F8] tracking-tighter">
                  {executionStats.time > 0 ? `${executionStats.time} MS` : "---"}
                </span>
                <div className="mt-4 w-full h-1 bg-[#4B87F8]/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#FFD700] transition-all duration-1000"
                    style={{ width: `${Math.min((executionStats.time / 1000) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Signature */}
        <div className="mt-32 w-full flex items-center gap-12 opacity-10">
          <div className="h-[3px] flex-grow bg-[#4B87F8]"></div>
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 bg-[#FFD700] rotate-45"></div>
            <span className="text-[14px] font-black uppercase tracking-[2em] text-[#4B87F8] hidden md:block">HECADEMY_DEV_ENVIRONMENT_X1</span>
            <div className="w-3 h-3 bg-[#FFD700] rotate-45"></div>
          </div>
          <div className="h-[3px] flex-grow bg-[#4B87F8]"></div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CodeEditor;

