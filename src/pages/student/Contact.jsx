import React, { useEffect, useState } from "react";
import Footer from "../../components/student/Footer";
import Loading from "../../components/student/Loading";
import axios from "axios";
import { toast } from "../../context/ToastContext";
import { useNavigate } from "react-router-dom";
import { Mail, Phone, MapPin, Send, MessageSquare, ChevronRight, Sparkles, Globe } from "lucide-react";
import { motion } from "framer-motion";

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
    const timer = setTimeout(() => setLoading(false), 1000);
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
        toast.success("Message Sent Successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else toast.error(data.message);
    } catch (err) {
      toast.error("Failed to send message. Please check your connection.");
    } finally {
      setSending(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="bg-[#B0E0E6]/10 min-h-screen flex flex-col selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">

      <div className="flex-grow relative md:px-36 px-6 py-16 lg:py-24 text-left overflow-hidden">

        {/* Backdrop Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#4B87F8]/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>

        {/* 🏔️ Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-4 mb-20 border-b-2 border-[#4B87F8]/10 pb-12"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-1 bg-[#FFD700] rounded-full"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8] italic">Support Center</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-[#4B87F8] leading-none">
            Get in <span className="text-[#FFD700]">Touch</span>
          </h1>
          <div className="flex items-center gap-3 mt-4 text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">
            <span onClick={() => navigate("/")} className="hover:text-[#4B87F8] cursor-pointer transition-colors text-[#4B87F8]">Home</span>
            <span>/</span>
            <span className="text-[#4B87F8] italic">Help Info</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* 📡 Left: Contact Discovery Icons */}
          <div className="lg:col-span-5 space-y-12">
            <section className="space-y-10">
              <div className="flex items-center gap-6">
                <h2 className="text-2xl font-black uppercase italic text-[#4B87F8] tracking-tighter">Reach Us</h2>
                <div className="h-0.5 flex-grow bg-[#4B87F8]/5 rounded-full"></div>
              </div>

              <div className="space-y-6">
                {[
                  { icon: <Mail size={20} />, label: "Email Support", value: "support@hecademy.com", tag: "Direct Link" },
                  { icon: <Phone size={20} />, label: "Call Support", value: "+91 9344718155", tag: "Live Call" },
                  { icon: <MapPin size={20} />, label: "Office Address", value: "Innovation St, Bangalore, India", tag: "Hecademy Hub" }
                ].map((node, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ x: 10 }}
                    className="group flex items-center gap-6 p-6 bg-white border-2 border-[#4B87F8]/5 rounded-[2rem] hover:border-[#4B87F8] transition-all shadow-[12px_12px_0_0_#4B87F805] hover:shadow-none"
                  >
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#4B87F8] text-white shadow-[6px_6px_0_0_#FFD700]">
                      {node.icon}
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] font-black uppercase tracking-widest text-[#FFD700] italic">{node.tag}</span>
                      <span className="text-[10px] font-black uppercase opacity-20 text-[#4B87F8]">{node.label}</span>
                      <span className="text-sm font-black text-[#4B87F8] italic tracking-tight">{node.value}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Availability Capsule */}
            <div className="bg-[#4B87F8] p-10 rounded-[3rem] text-white relative overflow-hidden group shadow-2xl shadow-[#4B87F8]/20">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Globe size={100} className="animate-spin-slow" />
              </div>
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#FFD700] animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD700]">We are Here</span>
                </div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter">Always Ready</h3>
                <p className="text-[11px] font-bold text-white/70 uppercase leading-relaxed italic border-l-2 border-[#FFD700]/40 pl-4">
                  Our team usually answers within one day. We handle important messages as fast as we can.
                </p>
              </div>
            </div>
          </div>

          {/* 📝 Right: Message Terminal */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white border-[6px] border-[#4B87F8]/5 p-8 md:p-14 rounded-[3.5rem] shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-[#FFD700] opacity-20"></div>

              <div className="flex items-center justify-between mb-12">
                <h2 className="text-2xl md:text-3xl font-black uppercase italic text-[#4B87F8] tracking-tighter">Send Message</h2>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FFD700]"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#4B87F8]/20"></div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-[0.2em] text-[#4B87F8]/40 ml-2 italic">Your Name</label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      type="text"
                      required
                      placeholder="FULL NAME"
                      className="w-full px-6 py-5 rounded-2xl bg-[#B0E0E6]/10 border-2 border-transparent focus:border-[#4B87F8] focus:bg-white outline-none font-black uppercase text-[11px] text-[#4B87F8] transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-[0.2em] text-[#4B87F8]/40 ml-2 italic">Your Email</label>
                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email"
                      required
                      placeholder="EMAIL_ADDRESS"
                      className="w-full px-6 py-5 rounded-2xl bg-[#B0E0E6]/10 border-2 border-transparent focus:border-[#4B87F8] focus:bg-white outline-none font-black uppercase text-[11px] text-[#4B87F8] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-[0.2em] text-[#4B87F8]/40 ml-2 italic">Subject</label>
                  <input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    type="text"
                    required
                    placeholder="WHAT IS THIS ABOUT?"
                    className="w-full px-6 py-5 rounded-2xl bg-[#B0E0E6]/10 border-2 border-transparent focus:border-[#4B87F8] focus:bg-white outline-none font-black uppercase text-[11px] text-[#4B87F8] transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-[0.2em] text-[#4B87F8]/40 ml-2 italic">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    required
                    placeholder="TYPE HERE..."
                    className="w-full px-6 py-5 rounded-3xl bg-[#B0E0E6]/10 border-2 border-transparent focus:border-[#4B87F8] focus:bg-white outline-none font-black uppercase text-[11px] text-[#4B87F8] transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-6 bg-[#4B87F8] text-white font-black uppercase tracking-[0.5em] text-xs rounded-2xl shadow-[12px_12px_0_0_#FFD700] hover:shadow-none hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all active:scale-95 flex items-center justify-center gap-4 disabled:opacity-50"
                >
                  <Send size={16} /> {sending ? "SENDING..." : "SEND NOW"}
                </button>
              </form>
            </motion.div>
          </div>
        </div>

        {/* 🏔️ FAQ Reveal */}
        <div className="mt-32">
          <div className="flex items-center gap-6 mb-16">
            <h2 className="text-3xl md:text-5xl font-black uppercase italic text-[#4B87F8] tracking-tighter">Common <span className="text-[#FFD700]">Questions</span></h2>
            <div className="h-0.5 flex-grow bg-[#4B87F8]/10 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { q: "How to Join?", a: "Go to the course list, pick a topic, and start learning right away.", tag: "Join" },
              { q: "Phone Support?", a: "Hecademy is fast and works great on any phone or tablet.", tag: "Phone" },
              { q: "My Certificates?", a: "When you finish a course, your certificate is ready and safe.", tag: "Results" },
              { q: "Account Help?", a: "Use the reset options or send us a message if you need help.", tag: "Help" }
            ].map((faq, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="group bg-white p-10 rounded-[2.5rem] border-2 border-[#4B87F8]/5 hover:border-[#FFD700] transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:rotate-12 transition-transform text-[#4B87F8]">
                  <MessageSquare size={80} />
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-[8px] font-black text-[#4B87F8] px-3 py-1 bg-[#FFD700] rounded-lg tracking-widest">{faq.tag}</span>
                  <h4 className="font-black text-xs uppercase italic text-[#4B87F8] tracking-tight">{faq.q}</h4>
                </div>
                <p className="text-[11px] font-bold text-[#4B87F8]/40 uppercase italic leading-relaxed border-l-2 border-[#FFD700] pl-6 group-hover:border-[#4B87F8] transition-colors">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      <Footer />

      <style>{`
        .animate-spin-slow { animation: spin 20s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default Contact;
