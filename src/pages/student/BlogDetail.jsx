import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppContext } from '../../context/AppContext';
import { toast } from '../../context/ToastContext';
import Footer from '../../components/student/Footer';
import Loading from '../../components/student/Loading';
import {
    Calendar,
    MessageCircle,
    Eye,
    ThumbsUp,
    ThumbsDown,
    Send,
    ArrowLeft,
    Terminal,
    Share2,
    Clock,
    AlertCircle,
    User,
    CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BlogDetail = () => {
    const { blogId } = useParams();
    const navigate = useNavigate();
    const { backendUrl, token, userData, isEducator } = useContext(AppContext);

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [commentText, setCommentText] = useState('');
    const [voting, setVoting] = useState(false);

    useEffect(() => {
        fetchBlog();
        window.scrollTo(0, 0);
    }, [blogId]);

    const fetchBlog = async () => {
        try {
            const headers = token ? { Authorization: `Bearer ${token}` } : {};
            const { data } = await axios.get(`${backendUrl}/api/blogs/${blogId}`, { headers });

            if (data.success) {
                setBlog(data.blog);
            } else {
                toast.error(data.message);
                navigate('/blogs');
            }
        } catch (error) {
            toast.error("Failed to load blog post");
            navigate('/blogs');
        } finally {
            setLoading(false);
        }
    };

    const handleVote = async (type) => {
        if (!token) return toast.info("Please login to vote");
        if (isEducator) return toast.error("Educators cannot vote on blogs");
        if (voting) return;
        setVoting(true);

        try {
            const { data } = await axios.post(`${backendUrl}/api/blogs/vote/${blogId}`,
                { type },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (data.success) {
                fetchBlog();
            }
        } catch (error) {
            toast.error("Vote failed");
        } finally {
            setVoting(false);
        }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!token) return toast.info("Please login to comment");
        if (isEducator) return toast.error("Educators cannot comment on blogs");
        if (!commentText.trim()) return;

        try {
            const { data } = await axios.post(`${backendUrl}/api/blogs/comment/${blogId}`,
                { text: commentText },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (data.success) {
                toast.success("Comment added");
                setCommentText('');
                fetchBlog();
            }
        } catch (error) {
            toast.error("Failed to post comment");
        }
    };

    const handleShare = async () => {
        const shareData = {
            title: blog.title,
            text: `Check out this blog post on Hecademy: ${blog.title}`,
            url: window.location.href
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(window.location.href);
                toast.success("Link copied to clipboard");
            }
        } catch (err) {
            console.error(err);
        }
    };

    const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric'
    });

    if (loading) return <Loading />;

    if (!blog) return null;

    const userHasUpvoted = blog.upvotes?.includes(userData?._id);
    const userHasDownvoted = blog.downvotes?.includes(userData?._id);

    return (
        <div className="min-h-screen bg-white">
            {/* 🛰️ Navigation Header */}
            <div className="bg-[#B0E0E6]/20 border-b-2 border-[#4B87F8]/5 py-6 px-6 md:px-20 sticky top-0 z-50 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <button
                        onClick={() => navigate('/blogs')}
                        className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-[#4B87F8] hover:translate-x-[-4px] transition-all"
                    >
                        <ArrowLeft size={16} className="group-hover:scale-125 transition-transform" />
                        <span className="hidden sm:inline">Back to Blogs</span>
                    </button>

                    <div className="flex items-center gap-6">
                        <div className="h-6 w-px bg-[#4B87F8]/10 hidden sm:block"></div>
                        <button
                            onClick={handleShare}
                            className="flex items-center gap-3 px-5 py-2.5 bg-white border-2 border-[#4B87F8]/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-[#4B87F8] hover:border-[#4B87F8] hover:shadow-lg transition-all"
                        >
                            <Share2 size={14} /> <span className="hidden sm:inline">Share Post</span>
                        </button>
                    </div>
                </div>
            </div>

            <main className="max-w-4xl mx-auto py-20 px-4 md:px-10">
                <article>
                    {/* 🏷️ Header Metadata */}
                    <header className="mb-16">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="px-3 py-1 bg-[#4B87F8] text-white text-[9px] font-black uppercase tracking-widest rounded-lg italic">Article</div>
                            <div className="h-[2px] w-8 bg-[#4B87F8]/10"></div>
                            <div className="flex items-center gap-2 opacity-30">
                                <Terminal size={12} className="text-[#4B87F8]" />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#4B87F8]">ID: {blog._id.slice(-6).toUpperCase()}</span>
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter leading-[0.9] mb-12 text-[#4B87F8]">
                            {blog.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-10 py-10 border-y-2 border-[#4B87F8]/5">
                            <div className="flex items-center gap-4 group">
                                <img src={blog.author?.imageUrl || 'https://via.placeholder.com/40'} className="w-12 h-12 rounded-xl border-2 border-[#4B87F8]/20 group-hover:border-[#4B87F8]/50 transition-all object-cover" alt={blog.author?.name} />
                                <div className="flex flex-col">
                                    <span className="text-[11px] font-black uppercase tracking-tight text-[#4B87F8]">{blog.author?.name}</span>
                                    <span className="text-[9px] font-black uppercase text-[#FFD700] italic">Instructor</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-8 text-[#4B87F8]/40">
                                <div className="flex items-center gap-2">
                                    <Calendar size={14} />
                                    <span className="text-[11px] font-black uppercase tracking-widest">{formatDate(blog.createdAt)}</span>
                                </div>
                                <div className="flex items-center gap-2 text-[#FFD700]">
                                    <Eye size={14} />
                                    <span className="text-[11px] font-black uppercase tracking-widest">{blog.views} Views</span>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* 🖼️ Hero Visual */}
                    <div className="mb-20 rounded-[3rem] overflow-hidden border-4 border-[#4B87F8]/5 shadow-[0_40px_80px_-15px_rgba(75,135,248,0.1)] relative group">
                        <img src={blog.thumbnail} alt={blog.title} className="w-full h-auto group-hover:scale-105 transition-transform duration-[2000ms]" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#B0E0E6]/20 to-transparent"></div>
                    </div>

                    {/* 📄 Content Stream */}
                    <div
                        className="prose prose-lg max-w-none text-[#4B87F8] font-bold leading-relaxed mb-24 blog-content-refined"
                        dangerouslySetInnerHTML={{ __html: blog.content }}
                    ></div>

                    {/* 📊 Engagement Terminal */}
                    {!isEducator && (
                        <div className="bg-[#B0E0E6]/10 border-4 border-[#4B87F8]/5 p-10 md:p-14 mb-24 relative overflow-hidden rounded-[3rem] group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD700]/5 blur-[60px] rounded-full"></div>

                            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                                <div className="text-center lg:text-left">
                                    <h4 className="text-2xl font-black uppercase italic mb-3 text-[#4B87F8]">Feedback Center</h4>
                                    <p className="text-[10px] font-black uppercase text-[#4B87F8]/40 tracking-[0.3em] italic">Post your vote for this article</p>
                                </div>

                                <div className="flex items-center gap-6">
                                    <button
                                        onClick={() => handleVote('up')}
                                        className={`group relative flex items-center gap-4 px-10 py-5 border-2 font-black text-xs uppercase transition-all rounded-2xl overflow-hidden ${userHasUpvoted ? 'bg-[#4B87F8] text-white border-transparent' : 'bg-white border-[#4B87F8]/10 text-[#4B87F8] hover:border-[#4B87F8]'}`}
                                    >
                                        <ThumbsUp size={18} className={userHasUpvoted ? 'fill-current' : ''} />
                                        <span>{blog.upvotes?.length || 0}</span>
                                    </button>
                                    <button
                                        onClick={() => handleVote('down')}
                                        className={`group relative flex items-center gap-4 px-10 py-5 border-2 font-black text-xs uppercase transition-all rounded-2xl overflow-hidden ${userHasDownvoted ? 'bg-red-500 text-white border-transparent' : 'bg-white border-[#4B87F8]/10 text-[#4B87F8] hover:border-red-500/50'}`}
                                    >
                                        <ThumbsDown size={18} className={userHasDownvoted ? 'fill-current' : ''} />
                                        <span>{blog.downvotes?.length || 0}</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 💬 Nexus Interaction Board */}
                    <div className="pt-24 border-t-2 border-[#4B87F8]/5">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-8 mb-16">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-[#B0E0E6]/30 rounded-2xl flex items-center justify-center text-[#4B87F8]">
                                    <MessageCircle size={24} />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black uppercase italic tracking-tighter text-[#4B87F8]">Comments</h3>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/40">{blog.comments?.length || 0} Comments</p>
                                </div>
                            </div>
                        </div>

                        {/* Comment Form */}
                        {!isEducator ? (
                            <form onSubmit={handleAddComment} className="mb-20 group relative">
                                <div className="absolute -inset-4 bg-[#4B87F8]/5 rounded-[2.5rem] -z-10 opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
                                <textarea
                                    value={commentText}
                                    onChange={(e) => setCommentText(e.target.value)}
                                    placeholder="Share your thoughts..."
                                    className="w-full bg-white border-4 border-[#4B87F8]/5 p-8 font-bold text-sm text-[#4B87F8] outline-none focus:border-[#4B87F8]/20 transition-all min-h-[160px] rounded-[2rem] placeholder:text-[#4B87F8]/20 shadow-sm"
                                ></textarea>
                                <div className="flex justify-end mt-6">
                                    <button
                                        type="submit"
                                        disabled={!commentText.trim()}
                                        className="group relative flex items-center gap-4 bg-[#4B87F8] text-white px-12 py-5 font-black uppercase tracking-[0.3em] text-[10px] rounded-2xl shadow-[10px_10px_0_0_#B0E0E6]/20 hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all disabled:opacity-50 disabled:translate-0 disabled:shadow-none"
                                    >
                                        <Send size={16} /> Post Comment
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="mb-20 bg-[#FFD700]/5 border-2 border-dashed border-[#FFD700]/20 p-10 flex flex-col items-center gap-4 rounded-[2.5rem]">
                                <AlertCircle size={32} className="text-[#FFD700]" />
                                <p className="text-[11px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/40 text-center leading-relaxed">Educator access level: Restricted from <br /> comments</p>
                            </div>
                        )}

                        {/* Comments Stream */}
                        <div className="space-y-10">
                            {blog.comments?.map((comment, i) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    key={i}
                                    className="flex flex-col sm:flex-row gap-6 group"
                                >
                                    <div className="flex-shrink-0 flex sm:flex-col items-center gap-4">
                                        <img src={comment.userImage || 'https://via.placeholder.com/48'} className="w-14 h-14 rounded-2xl border-2 border-[#4B87F8]/10 group-hover:border-[#4B87F8] transition-all object-cover shadow-sm" alt={comment.userName} />
                                        <div className="w-px h-full bg-[#4B87F8]/5 hidden sm:block"></div>
                                    </div>
                                    <div className="flex-grow">
                                        <div className="flex items-center gap-4 mb-3">
                                            <span className="text-xs font-black uppercase tracking-widest text-[#4B87F8]">{comment.userName}</span>
                                            <div className="h-1 w-1 rounded-full bg-[#FFD700]"></div>
                                            <div className="flex items-center gap-2 opacity-30 text-[#4B87F8]">
                                                <Clock size={10} />
                                                <span className="text-[9px] font-black uppercase">{formatDate(comment.date)}</span>
                                            </div>
                                        </div>
                                        <div className="bg-[#B0E0E6]/5 border-2 border-[#4B87F8]/5 p-7 group-hover:border-[#4B87F8]/10 transition-all rounded-[1.5rem] relative">
                                            <div className="absolute top-4 right-6 opacity-[0.05] group-hover:opacity-[0.15] transition-opacity">
                                                <MessageCircle size={40} className="text-[#4B87F8]" />
                                            </div>
                                            <p className="text-sm font-bold text-[#4B87F8]/70 leading-relaxed italic relative z-10">
                                                "{comment.text}"
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}

                            {blog.comments?.length === 0 && (
                                <div className="text-center py-24 border-2 border-dashed border-[#4B87F8]/5 rounded-[3rem] opacity-30">
                                    <User size={40} className="mx-auto mb-6 text-[#4B87F8]" />
                                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[#4B87F8]">Be the first to share your thoughts</p>
                                </div>
                            )}
                        </div>
                    </div>
                </article>
            </main>

            <Footer />

            <style>{`
                .blog-content-refined h1, .blog-content-refined h2, .blog-content-refined h3 {
                    font-family: inherit;
                    font-weight: 900;
                    text-transform: uppercase;
                    font-style: italic;
                    letter-spacing: -0.05em;
                    margin-top: 2.5em;
                    margin-bottom: 1.2em;
                    color: #4B87F8;
                    line-height: 1.1;
                }
                .blog-content-refined h2 { font-size: 2.25rem; }
                .blog-content-refined h3 { font-size: 1.5rem; }
                
                .blog-content-refined p {
                    margin-bottom: 1.8em;
                    line-height: 1.9;
                    font-size: 1.125rem;
                    color: rgba(75, 135, 248, 0.8);
                }
                
                .blog-content-refined ul {
                    list-style-type: none;
                    padding-left: 0;
                    margin-bottom: 2.5em;
                }
                
                .blog-content-refined li {
                    position: relative;
                    padding-left: 2rem;
                    margin-bottom: 1rem;
                    font-weight: 800;
                    text-transform: uppercase;
                    font-size: 0.95rem;
                    letter-spacing: 0.05em;
                    color: #4B87F8;
                }
                
                .blog-content-refined li::before {
                    content: "";
                    position: absolute;
                    left: 0;
                    top: 0.7rem;
                    width: 1rem;
                    height: 3px;
                    background: #FFD700;
                    border-radius: 2px;
                }

                .blog-content-refined strong {
                    color: #4B87F8;
                    font-weight: 950;
                }

                .blog-content-refined blockquote {
                    border-left: 8px solid #B0E0E6;
                    padding: 2rem;
                    background: rgba(176, 224, 230, 0.1);
                    border-radius: 1.5rem;
                    margin: 3rem 0;
                    font-style: italic;
                    color: #4B87F8;
                }
            `}</style>
        </div>
    );
};

export default BlogDetail;
