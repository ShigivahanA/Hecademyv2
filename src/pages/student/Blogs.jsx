import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AppContext } from '../../context/AppContext';
import { toast } from '../../context/ToastContext';
import Footer from '../../components/student/Footer';
import Loading from '../../components/student/Loading';
import {
    Calendar,
    Eye,
    Terminal,
    ArrowRight,
    Search,
    Filter
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Blogs = () => {
    const { backendUrl } = useContext(AppContext);
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchBlogs();
        window.scrollTo(0, 0);
    }, []);

    const fetchBlogs = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/api/blogs/all`);
            if (data.success) {
                setBlogs(data.blogs);
            }
        } catch (error) {
            toast.error("Failed to load blogs");
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric'
    });

    const filteredBlogs = blogs.filter(blog =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-[#4B87F8]/10 selection:text-[#4B87F8]">
            {/* 📟 Dynamic Article Header */}
            <div className="bg-[#B0E0E6]/20 py-24 md:py-32 px-6 md:px-20 relative overflow-hidden border-b-4 border-[#4B87F8]/5">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#4B87F8 1px, transparent 1px), linear-gradient(90deg, #4B87F8 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

                <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-[2px] bg-[#4B87F8]"></div>
                        <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.5em] text-[#4B87F8] italic">Knowledge Archives</span>
                        <div className="w-12 h-[2px] bg-[#4B87F8]"></div>
                    </div>

                    <h1 className="text-4xl md:text-8xl font-black italic uppercase text-[#4B87F8] tracking-tighter leading-[0.85] mb-8">
                        The <span className="text-[#FFD700]">Insight</span> <br /> Journal
                    </h1>

                    <p className="max-w-2xl text-[#4B87F8]/60 font-bold uppercase text-xs md:text-sm tracking-tight leading-relaxed italic mb-12">
                        Deep dives into coding patterns, industry trends, and technical excellence curated by the Hecademy network.
                    </p>

                    {/* Search Bar */}
                    <div className="w-full max-w-xl relative group">
                        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                            <Search size={18} className="text-[#4B87F8]/30 group-focus-within:text-[#4B87F8] transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search Archives..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white border-2 border-[#4B87F8]/10 rounded-[2rem] py-5 pl-16 pr-8 text-[#4B87F8] font-black uppercase tracking-widest text-xs outline-none focus:border-[#4B87F8] focus:shadow-[0_0_40px_rgba(75,135,248,0.1)] transition-all placeholder:text-[#4B87F8]/20"
                        />
                    </div>
                </div>
            </div>

            {/* 📚 Main Feed */}
            <div className="flex-grow py-20 px-6 md:px-20 max-w-7xl mx-auto w-full">
                {loading ? (
                    <Loading />
                ) : filteredBlogs.length === 0 ? (
                    <div className="text-center py-32 bg-[#B0E0E6]/5 border-2 border-dashed border-[#4B87F8]/10 rounded-[3rem] opacity-50 italic">
                        <p className="font-black uppercase text-[#4B87F8] text-2xl tracking-tighter">No matching archives found</p>
                        <button onClick={() => setSearchTerm('')} className="mt-6 text-[10px] font-black uppercase text-[#4B87F8] border-b-2 border-[#FFD700] hover:tracking-widest transition-all">Clear Selection</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                        {filteredBlogs.map((blog, idx) => (
                            <motion.div
                                key={blog._id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                onClick={() => navigate(`/blogs/${blog._id}`)}
                                className="group bg-white rounded-[2.5rem] border-2 border-[#4B87F8]/5 overflow-hidden cursor-pointer shadow-sm hover:border-[#4B87F8]/20 transition-all duration-500 hover:shadow-[30px_30px_60px_-15px_rgba(75,135,248,0.08)]"
                            >
                                <div className="h-64 overflow-hidden relative">
                                    <img
                                        src={blog.thumbnail || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97'}
                                        alt={blog.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                                    />
                                    <div className="absolute top-6 left-6 bg-[#FFD700] text-[#4B87F8] text-[9px] font-black uppercase px-4 py-2 rounded-xl shadow-lg italic">
                                        {blog.tags[0] || 'Uncategorized'}
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-0 group-hover:opacity-40 transition-opacity"></div>
                                </div>
                                <div className="p-8 md:p-10">
                                    <div className="flex items-center gap-6 mb-6">
                                        <div className="flex items-center gap-2 text-[#4B87F8]/30">
                                            <Calendar size={12} />
                                            <span className="text-[10px] font-black uppercase tracking-widest">{formatDate(blog.createdAt)}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-[#FFD700]">
                                            <Eye size={12} />
                                            <span className="text-[10px] font-black uppercase tracking-widest">{blog.views} Reads</span>
                                        </div>
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-black uppercase italic leading-[1.1] mb-6 group-hover:text-[#4B87F8] transition-colors line-clamp-2 min-h-[3rem] tracking-tighter text-[#4B87F8]">
                                        {blog.title}
                                    </h3>
                                    <p className="text-sm font-bold text-[#4B87F8]/40 line-clamp-3 mb-10 leading-relaxed italic uppercase tracking-tight">
                                        {blog.content.replace(/<[^>]*>/g, '')}
                                    </p>
                                    <div className="flex items-center justify-between pt-8 border-t-2 border-[#4B87F8]/5">
                                        <div className="flex items-center gap-4">
                                            <img src={blog.author?.imageUrl || 'https://via.placeholder.com/30'} className="w-10 h-10 rounded-xl border-2 border-[#4B87F8]/10 group-hover:border-[#4B87F8]/30 transition-all object-cover" alt={blog.author?.name} />
                                            <div className="flex flex-col">
                                                <span className="text-[10px] font-black uppercase tracking-tight text-[#4B87F8]">{blog.author?.name}</span>
                                                <span className="text-[8px] font-black uppercase text-[#4B87F8]/30 italic">Educator</span>
                                            </div>
                                        </div>
                                        <div className="w-10 h-10 rounded-xl bg-[#B0E0E6]/10 flex items-center justify-center text-[#4B87F8] group-hover:bg-[#4B87F8] group-hover:text-white transition-all group-hover:rotate-45">
                                            <ArrowRight size={18} />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default Blogs;
