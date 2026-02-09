import React, { useState, useContext, useEffect } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";
import Footer from "../../components/student/Footer";
import { toast } from "../../context/ToastContext";
import { AppContext } from "../../context/AppContext";
import Loading from "../../components/student/Loading";

const languages = [
  { label: "FRONT_END // STACK", value: "frontend" },
  { label: "PYTHON_ARCHIVE", value: "python" },
  { label: "JAVA_CORE", value: "java" },
];

const CodeEditor = () => {
  const [language, setLanguage] = useState("frontend");
  const [htmlCode, setHtmlCode] = useState(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HECADEMY_PROJECT_01</title>
  </head>
  <body>
    <div class="terminal-container">
      <h1 id="statusHeader">System Online</h1>
      <p>Laboratory Environment Initialized. Track 0.1 active.</p>
      <button id="colorBtn">EXECUTE_SHADOW_FLIP</button>
    </div>
  </body>
</html>`);

  const [cssCode, setCssCode] = useState(`body {
  background: #f0f0f0;
  font-family: 'JetBrains Mono', monospace;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  margin: 0;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.terminal-container {
  background: white;
  padding: 60px;
  border: 4px solid #1D1616;
  box-shadow: 15px 15px 0 #D84040;
  text-align: center;
}

h1 {
  margin: 0 0 20px 0;
  color: #1D1616;
  text-transform: uppercase;
  font-size: 3rem;
  font-weight: 900;
  letter-spacing: -2px;
}

p {
  color: #666;
  font-weight: bold;
  margin-bottom: 30px;
}

button {
  background: #D84040;
  color: white;
  border: 4px solid #1D1616;
  padding: 15px 30px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 6px 6px 0 #1D1616;
}

button:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0 #1D1616;
}

button:active {
  transform: translate(0, 0);
  box-shadow: none;
}`);

  const [jsCode, setJsCode] = useState(`// HECADEMY_IDE_SCRIPT_INIT
const btn = document.getElementById('colorBtn');
const header = document.getElementById('statusHeader');

btn.addEventListener('click', () => {
  const isDark = document.body.style.background === 'rgb(29, 22, 22)';
  
  // Toggle Shadow Flip
  document.body.style.background = isDark ? '#f0f0f0' : '#1D1616';
  header.style.color = isDark ? '#1D1616' : '#EEEEEE';
  
  console.log(isDark ? "RESTORING_LIGHT_STATE" : "DEPLOYING_DARK_MODE");
});`);

  const [backendTemplates] = useState({
    python: `def initialize_system():
    print("---------------------------------")
    print("HECADEMY_PYTHON_CORE_V2 // ONLINE")
    print("---------------------------------")
    
    status = "READY"
    load_factor = 0.85
    
    print(f"KERNEL_STATUS: {status}")
    print(f"LOAD_OPTIMIZATION: {load_factor * 100}%")

initialize_system()`,
    java: `public class Main {
    public static void main(String[] args) {
        System.out.println("---------------------------------");
        System.out.println("HECADEMY_JAVA_V8 // BOOT_COMPLETE");
        System.out.println("---------------------------------");
        
        String protocol = "SECURE_LINK_01";
        int nodes = 12;
        
        System.out.println("ACTIVE_PROTOCOL: " + protocol);
        System.out.println("NODES_IN_CLUSTER: " + nodes);
    }
}`
  });

  const [backendCode, setBackendCode] = useState(backendTemplates.python);
  const [output, setOutput] = useState("");
  const [activeTab, setActiveTab] = useState("html");
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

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

  const handleRunCode = async () => {
    setLoading(true);
    setOutput("");

    try {
      if (language === "frontend") {
        const html = `
          <html>
            <head>
              <style>${cssCode}</style>
            </head>
            <body>
              ${htmlCode}
              <script>${jsCode}</script>
            </body>
          </html>
        `;
        const iframe = document.getElementById("outputFrame");
        if (iframe) iframe.srcdoc = html;
        setLoading(false);
        return;
      }

      const token = await getToken();
      const { data } = await axios.post(
        `${backendUrl}/api/code/run`,
        { language, code: backendCode },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setOutput(data.success ? data.output : `Error: ${data.error}`);
    } catch (err) {
      console.error(err);
      toast.error("Execution Interrupted");
      setOutput(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!userData) {
    return (
      <div className="min-h-screen bg-[#F5F5F7] flex flex-col justify-center items-center px-4 py-20">
        <div className="max-w-md w-full bg-white border-4 border-[#1D1616] p-10 shadow-[8px_8px_0_0_#D84040]">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-[#D84040]"></div>
            <span className="text-[10px] font-black uppercase tracking-widest opacity-40">ACCESS_DENIED</span>
          </div>
          <h1 className="text-3xl font-black uppercase italic mb-4 text-[#1D1616]">Unauthorized</h1>
          <p className="font-bold text-gray-500 mb-8 uppercase text-sm leading-tight">
            Biometric authentication required to access development environment.
          </p>
          <a href="/" className="inline-block w-full py-4 bg-[#1D1616] text-white font-black uppercase tracking-widest text-center transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#D84040] active:translate-y-0">
            Return to Base
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex flex-col">
      <div className="flex-grow py-12 px-4 md:px-10 lg:px-20 max-w-[1600px] mx-auto w-full">

        {/* Environment Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-[#D84040]"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#1D1616]/40">CORE_DEV_ENVIRONMENT // V.2.0</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-[#1D1616] leading-none">
              IDE_<span className="text-[#D84040]">TERMINAL</span>
            </h1>
          </div>

          <div className="flex flex-col gap-2 w-full md:w-auto">
            <span className="text-[9px] font-black uppercase tracking-widest text-right opacity-40 bg-[#1D1616] text-white px-2 py-1">SECURE_SYNC_ACTIVE</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="px-6 py-3 font-black uppercase tracking-widest text-xs border-4 border-[#1D1616] bg-white transition-all hover:shadow-[4px_4px_0_0_#D84040] outline-none"
            >
              {languages.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">

          {/* Editor Surface */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-4 px-2">
              <div className="flex gap-2">
                {language === "frontend" ? ["html", "css", "js"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest border-2 transition-all ${activeTab === tab
                      ? "bg-[#1D1616] text-white border-[#1D1616]"
                      : "bg-white text-[#1D1616] border-[#1D1616] hover:bg-gray-100"
                      }`}
                  >
                    {tab}
                  </button>
                )) : (
                  <div className="px-4 py-2 text-[10px] font-black uppercase tracking-widest bg-[#1D1616] text-white border-2 border-[#1D1616]">
                    {language.replace('-', '_')}
                  </div>
                )}
              </div>
              <span className="text-[10px] font-black uppercase opacity-20 hidden md:block">S/N: 0X8E1616-IDE</span>
            </div>

            <div className="border-4 border-[#1D1616] shadow-[12px_12px_0_0_rgba(29,22,22,0.05)] relative bg-[#1E1E1E]">
              <div className="absolute top-2 right-4 z-10 flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D84040]"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-white opacity-20"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-white opacity-20"></div>
              </div>
              <Editor
                height="65vh"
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
                  fontSize: 14,
                  fontFamily: "'JetBrains Mono', monospace",
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  padding: { top: 20 }
                }}
              />
            </div>

            <button
              onClick={handleRunCode}
              disabled={loading}
              className="mt-6 py-5 bg-[#D84040] text-white font-black uppercase tracking-[0.4em] text-sm border-4 border-[#1D1616] shadow-[8px_8px_0_0_#1D1616] transition-all hover:-translate-y-1 hover:shadow-[12px_12px_0_0_#1D1616] active:translate-y-0 active:shadow-none disabled:opacity-50"
            >
              {loading ? "INITIALIZING_EXECUTION..." : "RUN_APPLICATION"}
            </button>
          </div>

          {/* Output Surface */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-4 px-2">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1D1616]">
                RUNTIME_OUTPUT // LIVE_PREVIEW
              </span>
              <span className="text-[10px] font-black uppercase text-[#D84040] animate-pulse">● STATUS: READY</span>
            </div>

            <div className="border-4 border-[#1D1616] flex-grow flex flex-col min-h-[400px] bg-white shadow-[12px_12px_0_0_rgba(216,64,64,0.05)]">
              {language === "frontend" ? (
                <iframe
                  id="outputFrame"
                  title="Output Preview"
                  sandbox="allow-scripts allow-same-origin"
                  className="w-full h-full min-h-[500px]"
                ></iframe>
              ) : (
                <div className="p-8 font-mono text-sm h-full overflow-auto bg-[#1D1616] text-[#EEEEEE]">
                  <div className="flex gap-2 mb-4 opacity-40">
                    <span>[SYSTEM]</span>
                    <span>LOGS</span>
                    <div className="h-px flex-grow bg-white/20 my-auto"></div>
                  </div>
                  {output || "> waiting for initialization..."}
                </div>
              )}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="p-4 border-2 border-[#1D1616]/10 flex flex-col">
                <span className="text-[8px] font-black uppercase opacity-40">MEMORY_USG</span>
                <span className="text-xl font-black italic">12.4 MB</span>
              </div>
              <div className="p-4 border-2 border-[#1D1616]/10 flex flex-col">
                <span className="text-[8px] font-black uppercase opacity-40">LATENCY_P99</span>
                <span className="text-xl font-black italic">14ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CodeEditor;

