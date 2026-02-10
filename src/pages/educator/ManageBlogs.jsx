import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AppContext } from '../../context/AppContext';
import { toast } from '../../context/ToastContext';
import {
    Calendar,
    Eye,
    ThumbsUp,
    ThumbsDown,
    MessageCircle,
    Trash2,
    Edit,
    ExternalLink,
    Terminal,
    BarChart,
    X,
    Save,
    Image as ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ManageBlogs = () => {
    const { backendUrl, token } = useContext(AppContext);
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingBlog, setEditingBlog] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    // Edit form state
    const [editTitle, setEditTitle] = useState('');
    const [editContent, setEditContent] = useState('');
    const [editTags, setEditTags] = useState('');
    const [editImage, setEditImage] = useState(null);

    useEffect(() => {
        fetchEducatorBlogs();
    }, []);

    const fetchEducatorBlogs = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/api/blogs/educator/my-blogs`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (data.success) {
                setBlogs(data.blogs);
            }
        } catch (error) {
            toast.error("Failed to load blogs");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (blogId) => {
        if (!window.confirm("Are you sure you want to delete this blog?")) return;
        try {
            const { data } = await axios.delete(`${backendUrl}/api/blogs/delete/${blogId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (data.success) {
                toast.success("Blog deleted");
                setBlogs(blogs.filter(b => b._id !== blogId));
            }
        } catch (error) {
            toast.error("Delete failed");
        }
    };

    const handleEditClick = (blog) => {
        setEditingBlog(blog);
        setEditTitle(blog.title);
        setEditContent(blog.content);
        setEditTags(blog.tags?.join(', ') || '');
        setEditImage(null);
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        const formData = new FormData();
        formData.append('title', editTitle);
        formData.append('content', editContent);
        formData.append('tags', JSON.stringify(editTags.split(',').map(t => t.trim())));
        if (editImage) formData.append('image', editImage);

        try {
            const { data } = await axios.put(`${backendUrl}/api/blogs/update/${editingBlog._id}`, formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (data.success) {
                toast.success("Blog updated");
                setEditingBlog(null);
                fetchEducatorBlogs();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error("Update failed");
        } finally {
            setSubmitting(false);
        }
    };

    const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric'
    });

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-10 h-10 border-4 border-[#4B87F8]/20 border-t-[#4B87F8] rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="p-4 md:p-10 bg-[#B0E0E6]/10 min-h-screen">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <div className="flex items-center gap-3 mb-3">
                        <Terminal size={14} className="text-[#FFD700]" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Organize_Your_Posts</span>
                    </div>
                    <h1 className="text-4xl font-black uppercase italic tracking-tighter leading-tight text-[#4B87F8]">
                        YOUR <span className="text-[#FFD700]">ARTICLE</span> LIST
                    </h1>
                </div>

                <div className="bg-white border-2 border-[#4B87F8]/10 px-6 py-4 shadow-[6px_6px_0_0_#4B87F8] flex items-center gap-6 rounded-2xl">
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/30">Articles</span>
                        <span className="text-xl font-black text-[#4B87F8]">{blogs.length}</span>
                    </div>
                    <div className="w-[1px] h-8 bg-[#4B87F8]/10"></div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#4B87F8]/30">Total Views</span>
                        <span className="text-xl font-black text-[#FFD700]">{blogs.reduce((acc, curr) => acc + curr.views, 0)}</span>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                {blogs.map((blog) => (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={blog._id}
                        className="bg-white border-2 border-[#4B87F8]/10 p-6 shadow-[8px_8px_0_0_#B0E0E6]/20 hover:-translate-y-1 transition-all rounded-[2rem]"
                    >
                        <div className="flex flex-col lg:flex-row gap-8">
                            {/* Image */}
                            <div className="w-full lg:w-48 h-32 bg-gray-50 flex-shrink-0 border-2 border-[#4B87F8]/10 overflow-hidden rounded-xl">
                                <img src={blog.thumbnail} className="w-full h-full object-cover" alt={blog.title} />
                            </div>

                            {/* Info */}
                            <div className="flex-grow">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="flex items-center gap-1.5 opacity-40">
                                        <Calendar size={12} className="text-[#4B87F8]" />
                                        <span className="text-[9px] font-black uppercase tracking-widest text-[#4B87F8]">{formatDate(blog.createdAt)}</span>
                                    </div>
                                    <div className={`px-2 py-0.5 text-[8px] font-black uppercase tracking-widest rounded-md ${blog.isPublished ? 'bg-[#4ADE80] text-white' : 'bg-gray-200 text-gray-500'}`}>
                                        {blog.isPublished ? 'Live' : 'Draft'}
                                    </div>
                                </div>

                                <h3 className="text-xl font-black uppercase italic tracking-tight mb-4 text-[#4B87F8]">{blog.title}</h3>

                                <div className="flex flex-wrap items-center gap-6">
                                    <div className="flex items-center gap-2 group">
                                        <Eye size={14} className="text-[#4B87F8]/20 group-hover:text-[#4B87F8]" />
                                        <span className="text-[11px] font-black text-[#4B87F8]">{blog.views} <span className="text-[10px] opacity-20 uppercase tracking-widest ml-1">Views</span></span>
                                    </div>
                                    <div className="flex items-center gap-2 group">
                                        <ThumbsUp size={14} className="text-[#4B87F8]/20 group-hover:text-[#4ADE80]" />
                                        <span className="text-[11px] font-black text-[#4ADE80]">{blog.upvotes?.length || 0}</span>
                                    </div>
                                    <div className="flex items-center gap-2 group">
                                        <ThumbsDown size={14} className="text-[#4B87F8]/20 group-hover:text-[#FFD700]" />
                                        <span className="text-[11px] font-black text-[#FFD700]">{blog.downvotes?.length || 0}</span>
                                    </div>
                                    <div className="flex items-center gap-2 group">
                                        <MessageCircle size={14} className="text-[#4B87F8]/20 group-hover:text-[#4B87F8]" />
                                        <span className="text-[11px] font-black text-[#4B87F8]">{blog.comments?.length || 0} <span className="text-[10px] opacity-20 uppercase tracking-widest ml-1">Comments</span></span>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-row lg:flex-col justify-end gap-3 min-w-[200px]">
                                <button
                                    onClick={() => navigate(`/blogs/${blog._id}`)}
                                    className="flex items-center justify-center gap-3 bg-[#4B87F8] text-white px-6 py-3 font-black uppercase tracking-widest text-[10px] hover:bg-[#FFD700] hover:text-[#4B87F8] transition-all rounded-xl shadow-[4px_4px_0_0_#B0E0E6]"
                                >
                                    <ExternalLink size={14} /> View
                                </button>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => handleDelete(blog._id)}
                                        className="flex items-center justify-center p-3 border-2 border-[#4B87F8]/10 hover:bg-[#FFD700]/10 text-[#FFD700] transition-colors rounded-xl"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleEditClick(blog)}
                                        className="flex items-center justify-center p-3 border-2 border-[#4B87F8]/10 hover:bg-[#4B87F8]/5 text-[#4B87F8] transition-colors rounded-xl"
                                    >
                                        <Edit size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {blogs.length === 0 && (
                    <div className="text-center py-20 bg-white border-2 border-[#4B87F8]/10 shadow-[8px_8px_0_0_#B0E0E6]/10 rounded-[2rem]">
                        <BarChart className="mx-auto mb-4 text-[#4B87F8]/10" size={48} />
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]/30">You haven't posted any articles yet</p>
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            <AnimatePresence>
                {editingBlog && (
                    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setEditingBlog(null)}
                            className="absolute inset-0 bg-[#4B87F8]/20 backdrop-blur-sm"
                        ></motion.div>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="relative w-full max-w-2xl bg-white border-4 border-[#4B87F8]/10 p-8 md:p-12 shadow-[15px_15px_0_0_#B0E0E6]/30 max-h-[90vh] overflow-y-auto rounded-[3rem]"
                        >
                            <button
                                onClick={() => setEditingBlog(null)}
                                className="absolute top-6 right-6 bg-[#4B87F8]/10 text-[#4B87F8] p-2 hover:bg-[#FFD700] hover:text-[#4B87F8] transition-colors rounded-xl"
                            >
                                <X size={20} />
                            </button>

                            <h2 className="text-3xl font-black uppercase italic mb-8 flex items-center gap-4 text-[#4B87F8]">
                                <Edit className="text-[#FFD700]" /> Edit Article
                            </h2>

                            <form onSubmit={handleUpdate} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest opacity-40 text-[#4B87F8]">Post Title</label>
                                    <input
                                        required
                                        type="text"
                                        value={editTitle}
                                        onChange={(e) => setEditTitle(e.target.value)}
                                        className="w-full bg-[#B0E0E6]/5 border-2 border-[#4B87F8]/10 p-4 font-black uppercase tracking-widest text-xs outline-none focus:border-[#4B87F8] transition-all rounded-xl text-[#4B87F8]"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest opacity-40 text-[#4B87F8]">Cover Image</label>
                                        <div className="relative group">
                                            <input
                                                type="file"
                                                onChange={(e) => setEditImage(e.target.files[0])}
                                                className="hidden"
                                                id="edit-blog-image"
                                                accept="image/*"
                                            />
                                            <label
                                                htmlFor="edit-blog-image"
                                                className="flex items-center gap-3 bg-[#B0E0E6]/5 border-2 border-[#4B87F8]/10 p-4 font-black uppercase tracking-widest text-[10px] cursor-pointer hover:border-[#4B87F8] transition-all rounded-xl text-[#4B87F8]"
                                            >
                                                <ImageIcon size={14} /> {editImage ? editImage.name : 'Change Image'}
                                            </label>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest opacity-40 text-[#4B87F8]">Topic Tags</label>
                                        <input
                                            type="text"
                                            value={editTags}
                                            onChange={(e) => setEditTags(e.target.value)}
                                            className="w-full bg-[#B0E0E6]/5 border-2 border-[#4B87F8]/10 p-4 font-black uppercase tracking-widest text-xs outline-none focus:border-[#4B87F8] rounded-xl text-[#4B87F8]"
                                            placeholder="React, Frontend, 2026"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest opacity-40 text-[#4B87F8]">Article Content</label>
                                    <textarea
                                        required
                                        value={editContent}
                                        onChange={(e) => setEditContent(e.target.value)}
                                        className="w-full bg-[#B0E0E6]/5 border-2 border-[#4B87F8]/10 p-4 font-bold text-sm outline-none focus:border-[#4B87F8] transition-all min-h-[200px] rounded-xl text-[#4B87F8]"
                                    ></textarea>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setEditingBlog(null)}
                                        className="flex-1 py-4 border-2 border-[#4B87F8]/10 font-black uppercase tracking-widest text-xs hover:bg-gray-50 transition-all text-[#4B87F8] rounded-xl"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="flex-1 bg-[#4B87F8] text-white py-4 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0_0_#FFD700] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-50 rounded-xl"
                                    >
                                        {submitting ? 'Updating...' : 'Save Changes'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ManageBlogs;
