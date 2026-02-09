import React, { useEffect, useState } from "react";
import Footer from "../../components/student/Footer";
import Loading from "../../components/student/Loading";
import { useNavigate } from "react-router-dom";
import { Lock, ShieldCheck, Eye, Database, Globe, UserCheck } from "lucide-react";

const PrivacyPolicy = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="bg-[#F5F5F7] min-h-screen">
      <div className="relative md:px-36 px-8 py-20 text-left">

        {/* Environment Header */}
        <div className="flex flex-col gap-2 mb-20 border-b-4 border-[#1D1616] pb-10">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[#D84040]"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#1D1616]/40">SECURITY_CLEARANCE // PRIVACY_DEPT</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-[#1D1616] leading-none">
            DATA_<span className="text-[#D84040]">PROTECTION</span>
          </h1>
          <div className="flex items-center gap-2 mt-4">
            <span onClick={() => navigate("/")} className="text-[10px] font-black uppercase text-[#D84040] cursor-pointer hover:underline">ROOT_DIR</span>
            <span className="text-[10px] font-black opacity-20">/</span>
            <span className="text-[10px] font-black uppercase opacity-60">PRIVACY_PROTOCOL_V.2</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Main Legal Console */}
          <div className="lg:col-span-8 space-y-12">

            {/* Meta Info Block */}
            <div className="bg-white border-2 border-[#1D1616] p-6 shadow-[8px_8px_0_0_rgba(29,22,22,0.05)] mb-12">
              <div className="flex flex-wrap gap-8 items-center">
                <div className="flex flex-col">
                  <span className="text-[8px] font-black uppercase tracking-widest text-[#1D1616]/40">VERSION_HASH</span>
                  <span className="text-[10px] font-black text-[#1D1616]">0X_8E1616_PRIV</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[8px] font-black uppercase tracking-widest text-[#1D1616]/40">LAST_SYNCHRONIZED</span>
                  <span className="text-[10px] font-black text-[#D84040]">OCTOBER_2025</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[8px] font-black uppercase tracking-widest text-[#1D1616]/40">ENCRYPTION_LAYER</span>
                  <span className="text-[10px] font-black text-green-600">AES_256_STABLE</span>
                </div>
              </div>
            </div>

            {/* Intro Module */}
            <section className="border-l-4 border-[#D84040] pl-8">
              <p className="text-sm md:text-base font-bold text-gray-400 uppercase leading-loose text-justify">
                At HECADEMY, YOUR PRIVACY IS OUR TOP PRIORITY. THIS PRIVACY POLICY EXPLAINS HOW WE COLLECT, USE, AND PROTECT YOUR PERSONAL INFORMATION WHEN YOU INTERACT WITH OUR WEBSITE, MOBILE APPLICATION, AND SERVICES. WE ARE COMMITTED TO TRANSPARENCY AND ENSURING THAT YOU HAVE FULL CONTROL OVER YOUR DATA REPOSITORIES.
              </p>
            </section>

            {/* 01. COLLECTION_PARAM */}
            <section>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-[#D84040] font-black italic text-xl">01 //</span>
                <h2 className="text-2xl font-black uppercase italic text-[#1D1616]">COLLECTION_PARAM</h2>
                <div className="h-px flex-grow bg-[#1D1616]/10"></div>
              </div>
              <div className="space-y-6">
                {[
                  { label: "ACCOUNT_INFO", desc: "NAME, EMAIL, PROFILE PHOTO, AND AUTHENTICATION DETAILS USED FOR REGISTRATION." },
                  { label: "COURSE_TELEMETRY", desc: "PROGRESS, QUIZ RESULTS, WATCH TIME, AND CERTIFICATION RECORDS." },
                  { label: "DEVICE_METRICS", desc: "BROWSER TYPE, IP ADDRESS, DEVICE IDENTIFIERS, AND ACCESS LOGS." },
                  { label: "TRANS_DATA", desc: "SECURE PAYMENT PROCESSING VIA THIRD-PARTY VENDORS (NO CARD DATA STORED)." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 items-start group">
                    <div className="w-1.5 h-1.5 bg-[#D84040] mt-2 group-hover:scale-150 transition-transform"></div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase text-[#1D1616] tracking-widest">{item.label}</span>
                      <p className="text-[11px] font-bold text-gray-400 uppercase leading-relaxed mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 02. USAGE_PROTOCOLS */}
            <section className="bg-white border-2 border-[#1D1616]/5 p-8 relative">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Eye className="w-16 h-16" />
              </div>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-[#D84040] font-black italic text-xl">02 //</span>
                <h2 className="text-2xl font-black uppercase italic text-[#1D1616]">USAGE_PROTOCOLS</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[11px] font-bold text-gray-400 uppercase">
                <div className="flex gap-4">
                  <ShieldCheck className="w-5 h-5 text-[#D84040] shrink-0" />
                  <p>TO PERSONALIZE YOUR DASHBOARD AND LEARNING RECOMMENDATIONS VIA SYNAPTIC MAPPING.</p>
                </div>
                <div className="flex gap-4">
                  <Globe className="w-5 h-5 text-[#D84040] shrink-0" />
                  <p>TO ANALYZE PROGRESS AND AWARD VERIFIABLE CERTIFICATES UPON MODULE COMPLETION.</p>
                </div>
                <div className="flex gap-4">
                  <Database className="w-5 h-5 text-[#D84040] shrink-0" />
                  <p>TO IMPROVE PLATFORM PERFORMANCE, STABILITY, AND OVERALL KERNEL EFFICIENCY.</p>
                </div>
                <div className="flex gap-4">
                  <Lock className="w-5 h-5 text-[#D84040] shrink-0" />
                  <p>TO ENSURE SYSTEM SECURITY AND PREVENT UNAUTHORIZED DATA BREACHES.</p>
                </div>
              </div>
            </section>

            {/* Additional Sections Container */}
            <div className="space-y-16 pt-8">
              {[
                { id: "03", title: "TRACKING_METRICS", content: "HECADEMY USES COOKIES AND ANALYTICS TOOLS TO GATHER INSIGHTS INTO PLATFORM USAGE. COOKIES HELP US REMEMBER PREFERENCES AND MAINTAIN ACTIVE SESSIONS." },
                { id: "04", title: "DATA_NODE_SHARING", content: "WE NEVER SELL OR RENT YOUR INFORMATION. DATA SHARING ONLY OCCURS WITH TRUSTED SERVICE PROVIDERS OR WHEN LEGALLY MANDATED BY GOVERNMENT UPLINK." },
                { id: "05", title: "RETENTION_POLICY", content: "DATA IS RETAINED ONLY AS LONG AS NECESSARY FOR OPERATIONAL CONTINUITY. INACTIVE ACCOUNTS ARE SECURELY PURGED FROM OUR REPOSITORIES AFTER SPECIFIED PERIODS." },
                { id: "06", title: "SECURITY_INTEGRITY", content: "HTTPS ENCRYPTION, SECURED APIS, AND PERIODIC AUDITS ARE STANDARD. WHILE WE FOLLOW ELITE STANDARDS, WE RECOMMEND UNIQUE PASSWORDS AND MFA ACTIVATION." }
              ].map((section, idx) => (
                <section key={idx}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-[#D84040] font-black italic text-sm">{section.id} //</span>
                    <h3 className="text-lg font-black uppercase italic text-[#1D1616]">{section.title}</h3>
                  </div>
                  <p className="text-[11px] font-bold text-gray-400 uppercase leading-loose border-l-2 border-[#1D1616]/10 pl-6">
                    {section.content}
                  </p>
                </section>
              ))}
            </div>

            {/* Rights Module */}
            <section className="bg-[#1D1616] p-10 text-white shadow-[12px_12px_0_0_#D84040]">
              <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 flex items-center justify-center border-2 border-[#D84040] text-[#D84040]">
                    <UserCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black uppercase italic tracking-tighter">USER_RIGHTS</h2>
                    <p className="text-[9px] font-black uppercase tracking-widest opacity-40">SOVEREIGN_DATA_CONTROL</p>
                  </div>
                </div>
                <div className="space-y-2 text-[10px] font-black uppercase text-right opacity-60">
                  <p>ACCESS // REVIEW</p>
                  <p>CORRECT // DELETE</p>
                  <p>OPT_OUT // EXPORT</p>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-[11px] font-bold uppercase text-[#EEEEEE] max-w-md">
                  TO EXERCISE THESE RIGHTS, ESTABLISH UPLINK VIA <span className="text-[#D84040]">PRIVACY@HECADEMY.COM</span>. RESPONSE LATENCY: 7 BUSINESS DAYS.
                </p>
                <button className="px-6 py-2 border-2 border-white text-[9px] font-black uppercase hover:bg-white hover:text-[#1D1616] transition-all">
                  INIT_REQUEST
                </button>
              </div>
            </section>

          </div>

          {/* Sidebar Telemetry */}
          <div className="lg:col-span-4 space-y-12">

            {/* Status Card */}
            <div className="p-8 border-4 border-[#1D1616] bg-white sticky top-24">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between border-b-2 border-[#1D1616] pb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#1D1616]">STATUS</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-green-600 uppercase">ENFORCED</span>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black uppercase text-[#1D1616]/40 mb-1">COMPLIANCE_LEVEL</span>
                    <div className="h-2 w-full bg-[#1D1616]/5 flex">
                      <div className="h-full w-[95%] bg-[#D84040]"></div>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black uppercase text-[#1D1616]/40 mb-1">ENCRYPTION_INDEX</span>
                    <div className="h-2 w-full bg-[#1D1616]/5 flex">
                      <div className="h-full w-full bg-[#1D1616]"></div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t-2 border-dashed border-[#1D1616]/10">
                  <p className="text-[9px] font-black uppercase leading-tight opacity-60 mb-4">
                    REGULATORY_FRAMEWORK: <br />
                    GDPR // CCPA // ISO_27001 <br />
                    VERIFIED_BY: CORE_AUDIT
                  </p>

                  <div className="flex flex-col gap-2">
                    <div className="px-3 py-1 bg-[#1D1616] text-white text-[8px] font-black uppercase tracking-widest w-fit">
                      TRUST_INDEX: 9.9/10
                    </div>
                    <div className="px-3 py-1 bg-[#D84040] text-white text-[8px] font-black uppercase tracking-widest w-fit">
                      FAILSAFE: ACTIVE
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Industrial Decal */}
            <div className="flex flex-col gap-2 opacity-10">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex gap-1">
                  {[...Array(20)].map((_, j) => (
                    <div key={j} className="w-1.5 h-1.5 border border-[#1D1616]"></div>
                  ))}
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Closing Agreement */}
        <div className="mt-32 p-10 border-4 border-[#1D1616] border-dashed text-center">
          <p className="text-[10px] font-black uppercase text-[#1D1616] opacity-40 leading-relaxed max-w-2xl mx-auto">
            BY USING HECADEMY, THE USER ACKNOWLEDGES COMPLETE COMPREHENSION AND ACCEPTANCE OF THESE DATA PROTOCOLS. MISSION CONTINUITY REQUIRES SYNCHRONIZATION WITH THESE STANDARDS.
          </p>
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
