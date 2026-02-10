import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import { toast } from '../../context/ToastContext';
import {
    User, Mail, Phone, BookOpen, Camera, ShieldCheck,
    Terminal, Loader2, Save, LogOut, Award, Activity, Settings
} from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = () => {
    const { userData, setUserData, backendUrl, token, logout, navigate, fetchUserData, certificates, fetchCertificates } = useContext(AppContext);

    useEffect(() => {
        if (!token) navigate('/login');
    }, [token]);

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [education, setEducation] = useState('');
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (userData) {
            setName(userData.name || '');
            setPhone(userData.phone || '');
            setEducation(userData.education || '');
        }
    }, [userData]);

    const hasChanges = userData && (
        name !== (userData.name || '') ||
        phone !== (userData.phone || '') ||
        education !== (userData.education || '') ||
        image !== null
    );

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('phone', phone);
            formData.append('education', education);
            if (image) formData.append('image', image);

            const { data } = await axios.post(backendUrl + '/api/user/update-profile', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (data.success) {
                toast.success("Profile Authenticated");
                await fetchUserData();
                setImage(null);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    if (!userData) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#B0E0E6]">
                <div className="w-16 h-16 border-[6px] border-[#4B87F8]/20 border-t-[#4B87F8] rounded-full animate-spin shadow-lg"></div>
                <p className="mt-6 text-[11px] font-black uppercase tracking-[0.5em] text-[#4B87F8] animate-pulse">Loading Your Profile...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#B0E0E6] pt-24 pb-20 px-6 md:px-16 selection:bg-[#4B87F8]/10 selection:text-[#4B87F8] relative overflow-hidden">
            {/* 🌀 Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] rotate-12 border-[100px] border-[#4B87F8]"></div>
                <div className="absolute top-0 right-0 w-[500px] h-[500px] border-[50px] border-[#4B87F8] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <header className="mb-16 md:mb-24 flex flex-col items-center text-center">
                    <div className="flex items-center gap-3 px-6 py-2 bg-white border-[3px] border-[#4B87F8] mb-10 shadow-[6px_6px_0_0_#FFD700] rounded-xl group hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-default">
                        <Terminal size={14} className="text-[#4B87F8] animate-pulse" />
                        <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em]">My Account Profile</span>
                    </div>

                    <h1 className="text-5xl md:text-9xl font-black uppercase italic leading-[0.8] mb-10 tracking-tighter text-[#4B87F8]">
                        USER <br />
                        <span className="relative inline-block mt-4">
                            PROFILE
                            <div className="absolute -bottom-4 left-0 w-full h-4 bg-[#FFD700] -z-10 skew-x-[-20deg]"></div>
                        </span>
                    </h1>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                    {/* Left Panel: Primary Identity */}
                    <div className="lg:col-span-4 space-y-10">
                        <div className="bg-white border-[4px] border-[#4B87F8] p-10 text-center relative overflow-hidden group shadow-[20px_20px_0_0_#4B87F8] hover:shadow-[24px_24px_0_0_#FFD700] transition-all duration-500 rounded-[3.5rem]">
                            <div className="relative inline-block mb-10">
                                <div className="absolute inset-[-10px] bg-[#B0E0E6]/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <img
                                    src={image ? URL.createObjectURL(image) : (userData.imageUrl || "https://res.cloudinary.com/db97fhpov/image/upload/v1738729517/profile_img_ezr00a.png")}
                                    alt="avatar"
                                    className="w-36 h-36 md:w-48 md:h-48 rounded-[2.5rem] object-cover ring-8 ring-white ring-offset-4 ring-offset-[#4B87F8]/5 group-hover:ring-[#4B87F8]/10 transition-all relative z-10 grayscale group-hover:grayscale-0 shadow-2xl"
                                />
                                <label className="absolute -bottom-4 -right-4 bg-[#4B87F8] p-4 rounded-2xl cursor-pointer hover:bg-[#FFD700] text-white hover:text-[#4B87F8] transition-all z-20 shadow-2xl active:scale-90 border-[3px] border-white">
                                    <Camera size={22} />
                                    <input type="file" hidden accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
                                </label>
                            </div>

                            <h2 className="text-3xl font-black text-[#4B87F8] uppercase italic tracking-tighter mb-2 leading-none">{userData.name}</h2>
                            <p className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.4em] mb-10 italic">Account ID: 0x{userData._id.slice(-8).toUpperCase()}</p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-6 bg-[#B0E0E6]/10 rounded-3xl border-2 border-[#4B87F8]/5 group/score hover:bg-[#B0E0E6]/20 transition-all shadow-sm">
                                    <div className="text-left">
                                        <p className="text-[9px] font-black text-[#4B87F8]/40 uppercase tracking-widest mb-1">Profile Completion</p>
                                        <p className="text-3xl font-black text-[#4B87F8] italic tracking-tighter">{userData.profileScore}%</p>
                                    </div>
                                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#4B87F8] shadow-sm border border-[#4B87F8]/5">
                                        <Activity size={20} className="animate-pulse" />
                                    </div>
                                </div>

                                <button
                                    onClick={logout}
                                    className="w-full py-5 flex items-center justify-center gap-4 text-[11px] font-black uppercase tracking-[0.3em] text-[#4B87F8]/60 hover:text-red-500 hover:bg-red-50 transition-all rounded-2xl italic border-2 border-transparent hover:border-red-100"
                                >
                                    <LogOut size={18} />
                                    Logout
                                </button>
                            </div>
                        </div>

                        {/* Awards Node */}
                        <div className="bg-white border-4 border-[#4B87F8] p-8 rounded-[3rem] space-y-6 shadow-[12px_12px_0_0_#4B87F8] group hover:shadow-[16px_16px_0_0_#FFD700] transition-all">
                            <div className="flex items-center justify-between border-b border-[#4B87F8]/10 pb-4">
                                <div className="flex items-center gap-3">
                                    <Award className="text-[#4B87F8]" size={22} />
                                    <span className="text-[11px] font-black text-[#4B87F8] uppercase tracking-widest italic">My Certificates</span>
                                </div>
                                <span className="text-[9px] font-black text-[#4B87F8]/30">{certificates?.length || 0} CERTIFICATES</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                {certificates && certificates.length > 0 ? (
                                    certificates.map((cert) => (
                                        <a
                                            key={cert._id}
                                            href={cert.certificateUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="aspect-square bg-[#B0E0E6]/10 rounded-2xl border-2 border-[#4B87F8]/5 flex items-center justify-center group/award hover:border-[#FFD700] hover:bg-[#FFD700]/5 transition-all shadow-sm"
                                            title={cert.courseId?.courseTitle}
                                        >
                                            <ShieldCheck size={28} className="text-[#FFD700] group-hover/award:scale-110 transition-transform" />
                                        </a>
                                    ))
                                ) : (
                                    [1, 2, 3].map(i => (
                                        <div key={i} className="aspect-square bg-white rounded-2xl border-2 border-[#4B87F8]/5 flex items-center justify-center opacity-20 grayscale">
                                            <ShieldCheck size={28} className="text-[#4B87F8]/10" />
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Panel: Identity Configuration */}
                    <div className="lg:col-span-8">
                        <form onSubmit={handleUpdate} className="bg-white border-[4px] border-[#4B87F8] p-10 md:p-14 space-y-12 shadow-[20px_20px_0_0_#4B87F8] group hover:shadow-[24px_24px_0_0_#FFD700] transition-all duration-500 rounded-[4rem]">
                            <div className="flex items-center justify-between border-b-2 border-[#4B87F8]/5 pb-8">
                                <div className="flex items-center gap-4">
                                    <Settings size={22} className="text-[#4B87F8] group-hover:rotate-90 transition-transform duration-700" />
                                    <h3 className="text-xl font-black text-[#4B87F8] uppercase italic tracking-tighter">Edit Profile Settings</h3>
                                </div>
                                <div className="hidden md:flex gap-1.5 line-height-none">
                                    {[...Array(5)].map((_, i) => (
                                        <div key={i} className="w-1.5 h-6 bg-[#4B87F8]" style={{ opacity: 0.1 + (i * 0.2) }}></div>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.3em] italic ml-1">Full Name</label>
                                    <div className="relative">
                                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#4B87F8]">
                                            <User size={20} />
                                        </div>
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full bg-[#B0E0E6]/5 border-[3px] border-[#4B87F8]/20 focus:bg-white focus:border-[#4B87F8] outline-none p-5 pl-14 text-sm font-black text-[#4B87F8] transition-all rounded-2xl shadow-sm placeholder:italic"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.3em] italic ml-1">Email Address</label>
                                    <div className="relative">
                                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#4B87F8]/30">
                                            <Mail size={20} />
                                        </div>
                                        <input
                                            type="email"
                                            value={userData.email}
                                            readOnly
                                            className="w-full bg-[#B0E0E6]/5 border-[3px] border-[#4B87F8]/10 outline-none p-5 pl-14 text-sm font-black text-[#4B87F8]/30 transition-all cursor-not-allowed rounded-2xl italic"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.3em] italic ml-1">Phone Number</label>
                                    <div className="relative">
                                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#4B87F8]">
                                            <Phone size={20} />
                                        </div>
                                        <input
                                            type="text"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="+00 00000 00000"
                                            className="w-full bg-[#B0E0E6]/5 border-[3px] border-[#4B87F8]/20 focus:bg-white focus:border-[#4B87F8] outline-none p-5 pl-14 text-sm font-black text-[#4B87F8] transition-all rounded-2xl shadow-sm"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.3em] italic ml-1">Education / School</label>
                                    <div className="relative">
                                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#4B87F8]">
                                            <BookOpen size={20} />
                                        </div>
                                        <input
                                            type="text"
                                            value={education}
                                            onChange={(e) => setEducation(e.target.value)}
                                            placeholder="Current Specialization"
                                            className="w-full bg-[#B0E0E6]/5 border-[3px] border-[#4B87F8]/20 focus:bg-white focus:border-[#4B87F8] outline-none p-5 pl-14 text-sm font-black text-[#4B87F8] transition-all rounded-2xl shadow-sm"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-8 flex flex-col md:flex-row items-center gap-8">
                                <button
                                    type="submit"
                                    disabled={loading || !hasChanges}
                                    className={`group relative w-full md:w-auto min-w-[240px] px-16 py-6 text-[11px] font-black uppercase tracking-[0.4em] italic transition-all rounded-[2rem] border-[3px] h-[68px] flex items-center justify-center ${loading || !hasChanges
                                            ? "bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed opacity-50 grayscale"
                                            : "bg-[#4B87F8] text-white border-white shadow-[12px_12px_0_0_#FFD700] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:scale-95"
                                        }`}
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-4">
                                        {loading ? <Loader2 className="animate-spin" size={20} /> : (
                                            <>
                                                Save Changes
                                                <Save size={20} className="group-hover:scale-125 transition-transform" />
                                            </>
                                        )}
                                    </span>
                                </button>
                                <div className="flex flex-col opacity-20">
                                    <span className="text-[8px] font-black uppercase tracking-widest text-[#4B87F8]">Version: 2.6.1</span>
                                    <span className="text-[8px] font-black uppercase tracking-widest text-[#4B87F8]">Sync: Enabled</span>
                                </div>
                            </div>
                        </form>

                        {userData.profileScore < 100 && (
                            <div className="mt-10 p-8 bg-white border-[4px] border-[#4B87F8] rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between group overflow-hidden relative shadow-[15px_15px_0_0_#4B87F8] transition-all border-dashed">
                                <div className="flex items-center gap-8 relative z-10 text-center md:text-left flex-col md:flex-row">
                                    <div className="w-20 h-20 bg-[#4B87F8] rounded-3xl flex items-center justify-center text-white shrink-0 shadow-lg">
                                        <Activity size={32} className="animate-pulse" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-xl font-black text-[#4B87F8] uppercase italic tracking-tighter">Complete Your Profile</h3>
                                        <p className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.3em] leading-relaxed italic">Fill in all details to verify your account.</p>
                                    </div>
                                </div>
                                <ShieldCheck className="text-[#4B87F8]/10 group-hover:text-[#4B87F8]/20 group-hover:scale-120 transition-all hidden md:block relative z-10" size={64} />
                            </div>
                        )}
                    </div>
                </div>

                {/* Studio Signature */}
                <div className="mt-32 w-full flex items-center gap-12 opacity-10">
                    <div className="h-[3px] flex-grow bg-[#4B87F8]"></div>
                    <div className="flex items-center gap-4">
                        <div className="w-3 h-3 bg-[#FFD700] rotate-45"></div>
                        <span className="text-[14px] font-black uppercase tracking-[2em] text-[#4B87F8] hidden md:block">HECADEMY PROFILE</span>
                        <div className="w-3 h-3 bg-[#FFD700] rotate-45"></div>
                    </div>
                    <div className="h-[3px] flex-grow bg-[#4B87F8]"></div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
