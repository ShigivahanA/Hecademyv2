import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import { toast } from '../../context/ToastContext';
import { Mail, Lock, User, Terminal, Loader2, ArrowRight, Eye, EyeOff, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Loading from '../../components/student/Loading';
import Footer from '../../components/student/Footer';

const Signup = () => {
    const { backendUrl, navigate, token } = useContext(AppContext);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);

    useEffect(() => {
        if (token) navigate('/');
        const timer = setTimeout(() => setPageLoading(false), 1500);
        return () => clearTimeout(timer);
    }, [token]);

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.post(backendUrl + '/api/auth/signup', { name, email, password, role });
            if (data.success) {
                toast.success(data.message);
                navigate('/verify-otp', { state: { email } });
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    if (pageLoading) return <Loading />;

    return (
        <div className="bg-[#B0E0E6] min-h-screen flex flex-col">
            <div className="flex-grow py-20 md:py-32 w-full px-6 md:px-16 lg:px-24 flex flex-col items-center relative overflow-hidden">

                {/* 🌀 Background Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] rotate-12 border-[100px] border-[#4B87F8]"></div>
                </div>

                {/* 🏛️ Header Module */}
                <div className="relative z-10 max-w-4xl mb-12 md:mb-16 flex flex-col items-center text-center">
                    <div className="flex items-center gap-3 px-6 py-2 bg-white border-[3px] border-[#4B87F8] mb-8 shadow-[6px_6px_0_0_#FFD700] rounded-xl group hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-default">
                        <Terminal size={14} className="text-[#4B87F8] animate-pulse" />
                        <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-[#4B87F8]">
                            New Account
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-7xl font-black uppercase italic leading-[0.8] mb-8 text-[#4B87F8] tracking-tighter">
                        Join <br />
                        <span className="relative inline-block mt-4">
                            Hecademy
                            <div className="absolute -bottom-2 md:-bottom-4 left-0 w-full h-3 md:h-4 bg-[#FFD700] -z-10 skew-x-[-20deg]"></div>
                        </span>
                    </h1>

                    <p className="text-sm md:text-xl font-bold uppercase tracking-tight max-w-2xl text-[#4B87F8]/70 leading-relaxed italic">
                        Create your profile to start learning. <br />
                        Become part of the global learner community.
                    </p>
                </div>

                {/* 🧱 Signup Matrix (The Form) */}
                <div className="relative z-10 w-full max-w-xl">
                    <form
                        onSubmit={onSubmitHandler}
                        className="group relative flex flex-col bg-white border-[4px] border-[#4B87F8] p-8 md:p-12 shadow-[16px_16px_0_0_#4B87F8] hover:shadow-[24px_24px_0_0_#FFD700] transition-all duration-500 rounded-[2rem] md:rounded-[3rem]"
                    >
                        {/* 🚩 Form Status Icon */}
                        <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#FFD700] border-[4px] border-[#4B87F8] rounded-2xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-transform duration-500 shadow-lg">
                            <ShieldCheck size={28} className="text-[#4B87F8]" />
                        </div>

                        <div className="space-y-8">
                            {/* Name Interface */}
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-[#4B87F8] uppercase tracking-[0.4em] flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-[#4B87F8]"></div>
                                    Full Name
                                </label>
                                <div className="relative group/input">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#4B87F8]/30 group-focus-within/input:text-[#4B87F8] transition-colors">
                                        <User size={20} />
                                    </div>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="YOUR NAME"
                                        className="w-full bg-[#B0E0E6]/10 border-[3px] border-[#4B87F8]/10 focus:border-[#4B87F8] outline-none p-5 pl-14 text-sm md:text-base font-black text-[#4B87F8] transition-all placeholder:text-[#4B87F8]/20 rounded-2xl md:rounded-[1.5rem] uppercase tracking-widest"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email Interface */}
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-[#4B87F8] uppercase tracking-[0.4em] flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-[#4B87F8]"></div>
                                    Email Address
                                </label>
                                <div className="relative group/input">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#4B87F8]/30 group-focus-within/input:text-[#4B87F8] transition-colors">
                                        <Mail size={20} />
                                    </div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="your@email.com"
                                        className="w-full bg-[#B0E0E6]/10 border-[3px] border-[#4B87F8]/10 focus:border-[#4B87F8] outline-none p-5 pl-14 text-sm md:text-base font-black text-[#4B87F8] transition-all placeholder:text-[#4B87F8]/20 rounded-2xl md:rounded-[1.5rem] uppercase tracking-widest"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password Interface */}
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-[#4B87F8] uppercase tracking-[0.4em] flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-[#FFD700]"></div>
                                    Password
                                </label>
                                <div className="relative group/input">
                                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#4B87F8]/30 group-focus-within/input:text-[#4B87F8] transition-colors">
                                        <Lock size={20} />
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full bg-[#B0E0E6]/10 border-[3px] border-[#4B87F8]/10 focus:border-[#4B87F8] outline-none p-5 pl-14 pr-14 text-sm md:text-base font-black text-[#4B87F8] transition-all placeholder:text-[#4B87F8]/20 rounded-2xl md:rounded-[1.5rem] tracking-[0.5em]"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-5 top-1/2 -translate-y-1/2 text-[#4B87F8]/30 hover:text-[#4B87F8] transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            {/* Role Module */}
                            <div className="flex items-center gap-6 py-2">
                                <button
                                    type="button"
                                    onClick={() => setRole('student')}
                                    className={`flex-1 py-4 text-[10px] font-black uppercase tracking-[0.3em] border-[3px] rounded-2xl transition-all ${role === 'student' ? 'bg-[#4B87F8] border-white text-white shadow-[6px_6px_0_0_#FFD700] -translate-x-1 -translate-y-1' : 'bg-[#B0E0E6]/10 border-[#4B87F8]/10 text-[#4B87F8]/40'}`}
                                >
                                    Student
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('educator')}
                                    className={`flex-1 py-4 text-[10px] font-black uppercase tracking-[0.3em] border-[3px] rounded-2xl transition-all ${role === 'educator' ? 'bg-[#4B87F8] border-white text-white shadow-[6px_6px_0_0_#FFD700] -translate-x-1 -translate-y-1' : 'bg-[#B0E0E6]/10 border-[#4B87F8]/10 text-[#4B87F8]/40'}`}
                                >
                                    Educator
                                </button>
                            </div>

                            {/* Submit Module */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="group relative w-full py-6 mt-6 bg-[#4B87F8] text-white font-black uppercase tracking-[0.4em] text-xs md:text-sm transition-all duration-300 hover:-translate-y-1 hover:-translate-x-1 active:translate-x-0 active:translate-y-0 shadow-[10px_10px_0_0_#FFD700] hover:shadow-[14px_14px_0_0_#FFD700] rounded-2xl md:rounded-3xl border-[3px] border-white active:shadow-none"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-3 italic">
                                    {loading ? <Loader2 className="animate-spin" size={20} /> : (
                                        <>
                                            Complete Registration
                                            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                                        </>
                                    )}
                                </span>
                            </button>
                        </div>

                        {/* Note */}
                        <div className="mt-12 pt-8 border-t-[3px] border-[#4B87F8]/10 flex justify-between items-center group-hover:border-[#FFD700]/30 transition-colors">
                            <div className="flex items-center gap-3">
                                <Sparkles size={16} className="text-[#FFD700]" />
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8]">Secure Registration</span>
                            </div>
                            <Link
                                to="/login"
                                className="text-[10px] font-black uppercase tracking-[0.3em] text-[#4B87F8] hover:text-[#FFD700] transition-colors"
                            >
                                Have an account? Login
                            </Link>
                        </div>
                    </form>
                </div>

                {/* 🏷️ Industrial Signature */}
                <div className="mt-24 md:mt-32 w-full flex items-center gap-12 opacity-30">
                    <div className="h-[3px] flex-grow bg-[#4B87F8]"></div>
                    <div className="flex items-center gap-4">
                        <div className="w-3 h-3 bg-[#FFD700] rotate-45"></div>
                        <span className="text-[14px] font-black uppercase tracking-[1.5em] text-[#4B87F8] hidden md:block">HECADEMY_REGISTRY_NODE</span>
                        <div className="w-3 h-3 bg-[#FFD700] rotate-45"></div>
                    </div>
                    <div className="h-[3px] flex-grow bg-[#4B87F8]"></div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Signup;
