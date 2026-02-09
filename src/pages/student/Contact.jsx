import React, { useEffect, useState } from "react";
import Footer from "../../components/student/Footer";
import Loading from "../../components/student/Loading";
import axios from "axios";
import { toast } from "../../context/ToastContext";
import { useNavigate } from "react-router-dom";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

const Contact = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/contact`,
        formData
      );

      if (data.success) {
        toast.success("COMMUNICATION_LINK_ESTABLISHED: Message Sent!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else toast.error(data.message);
    } catch (err) {
      toast.error("COMMUNICATION_FAULT: Please verify connection.");
    } finally {
      setSending(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="bg-[#F5F5F7] min-h-screen">
      <div className="relative md:px-36 px-8 py-20 text-left">

        {/* Environment Header */}
        <div className="flex flex-col gap-2 mb-20 border-b-4 border-[#1D1616] pb-10">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[#D84040]"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#1D1616]/40">COMMUNICATION_GRID // SECURE_LINE</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-[#1D1616] leading-none">
            CONTACT_<span className="text-[#D84040]">TERMINAL</span>
          </h1>
          <div className="flex items-center gap-2 mt-4">
            <span onClick={() => navigate("/")} className="text-[10px] font-black uppercase text-[#D84040] cursor-pointer hover:underline">ROOT_DIR</span>
            <span className="text-[10px] font-black opacity-20">/</span>
            <span className="text-[10px] font-black uppercase opacity-60">UPLINK_STATION</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Left: Contact Nodes */}
          <div className="lg:col-span-5 space-y-10">
            <section>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-2xl font-black uppercase italic text-[#1D1616]">STATION_INDEX</h2>
                <div className="h-px flex-grow bg-[#1D1616]/10"></div>
              </div>

              <div className="space-y-6">
                {[
                  { icon: <Mail className="w-5 h-5" />, label: "DATAFEED", value: "support@hecademy.com", protocol: "SMTP_01" },
                  { icon: <Phone className="w-5 h-5" />, label: "VOICE_LINK", value: "+91 9344718155", protocol: "VOIP_02" },
                  { icon: <MapPin className="w-5 h-5" />, label: "COORDINATES", value: "123 Innovation Street, BLR, IN", protocol: "GPS_03" }
                ].map((node, i) => (
                  <div key={i} className="group flex items-center gap-6 p-6 bg-white border-2 border-[#1D1616]/10 hover:border-[#1D1616] transition-all shadow-[6px_6px_0_0_transparent] hover:shadow-[6px_6px_0_0_#1D1616]">
                    <div className="w-12 h-12 flex items-center justify-center bg-[#1D1616] text-white shadow-[4px_4px_0_0_#D84040]">
                      {node.icon}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black uppercase tracking-widest text-[#D84040]">{node.protocol}</span>
                      <span className="text-[10px] font-black uppercase opacity-40 mb-1">{node.label}</span>
                      <span className="text-[12px] md:text-sm font-black text-[#1D1616] truncate">{node.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Industrial Decals */}
            <div className="hidden lg:block pt-10 border-t-2 border-dashed border-[#1D1616]/10">
              <div className="flex gap-2 mb-4">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-1 h-4 bg-[#1D1616]/10"></div>
                ))}
              </div>
              <p className="text-[9px] font-black uppercase leading-tight opacity-40 max-w-xs">
                SECURE_SYNC: ESTABLISHED <br />
                LATENCY: 14ms (P99) <br />
                UPTIME: 99.98% [NOMINAL]
              </p>
            </div>
          </div>

          {/* Right: Input Terminal */}
          <div className="lg:col-span-7">
            <div className="bg-white border-4 border-[#1D1616] p-8 md:p-12 shadow-[12px_12px_0_0_rgba(216,64,64,0.05)] relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-[#D84040]"></div>

              <div className="flex items-center justify-between mb-10">
                <h2 className="text-2xl font-black uppercase italic text-[#1D1616]">SEND_TRANSMISSION</h2>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-[#D84040] animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-[#1D1616]/20"></div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#1D1616]/40">USER_SIGNATURE</label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      type="text"
                      required
                      placeholder="FULL NAME"
                      className="w-full px-4 py-4 border-2 border-[#1D1616] outline-none font-black uppercase text-xs focus:shadow-[4px_4px_0_0_#D84040] transition-all bg-[#F5F5F7]/30"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#1D1616]/40">RETURN_UPLINK</label>
                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email"
                      required
                      placeholder="EMAIL_ADDRESS"
                      className="w-full px-4 py-4 border-2 border-[#1D1616] outline-none font-black uppercase text-xs focus:shadow-[4px_4px_0_0_#D84040] transition-all bg-[#F5F5F7]/30"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#1D1616]/40">TRANS_SUBJECT</label>
                  <input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    type="text"
                    required
                    placeholder="TOPIC_IDENTIFIER"
                    className="w-full px-4 py-4 border-2 border-[#1D1616] outline-none font-black uppercase text-xs focus:shadow-[4px_4px_0_0_#D84040] transition-all bg-[#F5F5F7]/30"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#1D1616]/40">RAW_DATA_STRING</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    required
                    placeholder="TYPE MESSAGE HERE..."
                    className="w-full px-4 py-4 border-2 border-[#1D1616] outline-none font-black uppercase text-xs focus:shadow-[4px_4px_0_0_#D84040] transition-all bg-[#F5F5F7]/30 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-5 bg-[#D84040] text-white font-black uppercase tracking-[0.4em] text-sm border-2 border-[#1D1616] shadow-[8px_8px_0_0_#1D1616] transition-all hover:-translate-y-1 hover:shadow-[12px_12px_0_0_#1D1616] active:translate-y-0 active:shadow-none disabled:opacity-50 flex items-center justify-center gap-4"
                >
                  {sending ? "TRANSMITTING..." : (
                    <>
                      <Send className="w-4 h-4" /> INITIALIZE_UPLINK
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-32">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-2xl md:text-4xl font-black uppercase italic text-[#1D1616]">KNOWLEDGE_BASE // FAQ</h2>
            <div className="h-0.5 flex-grow bg-[#1D1616]/10"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                q: "How can I enroll in a course?",
                a: "Simply visit our course list page, choose a course you like, and click 'Enroll'. Once enrolled, it will appear in your dashboard.",
                tag: "NAV_PROC"
              },
              {
                q: "Can I access my courses on mobile?",
                a: "Yes! Hecademy is fully responsive and works perfectly across all devices — laptops, tablets, and smartphones.",
                tag: "RESP_DISP"
              },
              {
                q: "Are there certificates available?",
                a: "Absolutely. Once you complete a course, you’ll receive a verifiable digital certificate directly in your profile.",
                tag: "CERT_VAL"
              },
              {
                q: "I forgot my login credentials. What should I do?",
                a: "Use the 'Forgot password' option on the login page or contact our support team using this form for quick assistance.",
                tag: "AUTH_LOSS"
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="group relative bg-white border-2 border-[#1D1616]/10 p-8 hover:border-[#D84040] transition-all overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                  <MessageSquare className="w-12 h-12" />
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[8px] font-black uppercase text-[#D84040] px-2 py-0.5 border border-[#D84040]">{faq.tag}</span>
                  <p className="font-black text-xs uppercase text-[#1D1616] tracking-tight">{faq.q}</p>
                </div>
                <p className="text-[11px] font-bold text-gray-400 uppercase leading-relaxed border-l-2 border-[#1D1616]/10 pl-4">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default Contact;

