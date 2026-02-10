import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AppContext } from '../../context/AppContext';
import { toast } from '../../context/ToastContext';
import {
    PenTool,
    Send,
    ImageIcon,
    Tag,
    Eye,
    FileText,
    Terminal,
    Sparkles,
    Layout,
    ArrowLeft,
    CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PublishBlog = () => {
    const { backendUrl, token } = useContext(AppContext);

    const [title, setTitle] = useState('');
    const [plainText, setPlainText] = useState('');
    const [tags, setTags] = useState('');
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPreview, setShowPreview] = useState(false);

    // Auto-formatting logic
    const formatContent = (text) => {
        if (!text) return "";

        let paragraphs = text.split(/\n\s*\n/);

        return paragraphs.map(p => {
            let trimmed = p.trim();
            if (!trimmed) return "";

            if (trimmed.startsWith('# ')) {
                return `<h2 style="font-size: 24px; font-weight: 900; color: #4B87F8; margin-top: 32px; margin-bottom: 16px; text-transform: uppercase; font-style: italic;">${trimmed.substring(2)}</h2>`;
            }
            if (trimmed.length < 100 && trimmed === trimmed.toUpperCase() && !trimmed.includes('.')) {
                return `<h3 style="font-size: 18px; font-weight: 900; color: #FFD700; margin-top: 24px; margin-bottom: 12px; text-transform: uppercase;">${trimmed}</h3>`;
            }

            if (trimmed.includes('\n- ') || trimmed.startsWith('- ')) {
                let items = trimmed.split(/\n- /).map(item => item.replace(/^- /, ''));
                return `<ul style="margin-bottom: 24px; padding-left: 20px;">${items.map(i => `<li style="margin-bottom: 8px; font-weight: 500; color: #4B87F8;">${i.trim()}</li>`).join('')}</ul>`;
            }

            return `<p style="margin-bottom: 24px; line-height: 1.8; color: #4B87F8; opacity: 0.8; font-weight: 500;">${trimmed.replace(/\n/g, '<br/>')}</p>`;
        }).join('');
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();
        if (!title || !plainText) return toast.error("Please fill in all required fields");

        setIsSubmitting(true);
        const formattedHTML = formatContent(plainText);

        const formData = new FormData();
        formData.append('title', title.toUpperCase());
        formData.append('content', formattedHTML);
        formData.append('tags', JSON.stringify(tags.split(',').map(t => t.trim())));
        if (image) formData.append('image', image);

        try {
            const { data } = await axios.post(`${backendUrl}/api/blogs/create`, formData, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (data.success) {
                toast.success("Article successfully published");
                setTitle('');
                setPlainText('');
                setTags('');
                setImage(null);
                setImagePreview(null);
                setShowPreview(false);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="p-4 md:p-10 bg-[#B0E0E6]/10 min-h-screen">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <div className="flex items-center gap-3 mb-3">
                        <Terminal size={14} className="text-[#FFD700]" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4B87F8]">Writing Center</span>
                    </div>
                    <h1 className="text-4xl font-black uppercase italic tracking-tighter leading-tight text-[#4B87F8]">
                        {showPreview ? 'PREVIEW' : 'NEW'} <span className="text-[#FFD700]">ARTICLE</span>
                    </h1>
                </div>

                <div className="flex flex-wrap gap-4">
                    <button
                        onClick={() => setShowPreview(!showPreview)}
                        className={`flex items-center gap-3 px-6 py-4 font-black uppercase tracking-widest text-[10px] border-2 border-[#4B87F8]/10 rounded-xl transition-all ${showPreview ? 'bg-[#4B87F8] text-white' : 'bg-white text-[#4B87F8]'} shadow-[4px_4px_0_0_#B0E0E6]/30 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none`}
                    >
                        {showPreview ? <ArrowLeft size={16} /> : <Eye size={16} />}
                        {showPreview ? 'Back to Editor' : 'Preview Article'}
                    </button>

                    {showPreview && (
                        <button
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            className="flex items-center gap-3 px-8 py-4 bg-[#FFD700] text-[#4B87F8] font-black uppercase tracking-widest text-[10px] shadow-[4px_4px_0_0_#4B87F8] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all disabled:opacity-50 rounded-xl border-2 border-white"
                        >
                            <CheckCircle size={16} /> {isSubmitting ? 'Publishing...' : 'Confirm & Publish'}
                        </button>
                    )}
                </div>
            </div>

            <AnimatePresence mode="wait">
                {!showPreview ? (
                    <motion.div
                        key="editor"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-10"
                    >
                        {/* Editor Module */}
                        <div className="lg:col-span-8 flex flex-col gap-8">
                            {/* Title Module */}
                            <div className="bg-white border-2 border-[#4B87F8]/10 p-6 md:p-8 shadow-[8px_8px_0_0_#B0E0E6]/20 rounded-[2.5rem]">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 block opacity-40 text-[#4B87F8]">Article Title</label>
                                <input
                                    required
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full text-2xl font-black uppercase italic tracking-tighter outline-none focus:text-[#FFD700] transition-colors placeholder:text-[#4B87F8]/10 text-[#4B87F8]"
                                    placeholder="Enter article title..."
                                />
                            </div>

                            {/* Content Module */}
                            <div className="bg-white border-2 border-[#4B87F8]/10 p-6 md:p-8 shadow-[8px_8px_0_0_#B0E0E6]/20 relative rounded-[2.5rem]">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 block opacity-40 text-[#4B87F8]">Article Content</label>
                                <div className="absolute top-6 right-6 md:top-8 md:right-8 flex items-center gap-2 text-[8px] font-black text-[#FFD700]">
                                    <Sparkles size={12} /> AUTO FORMATTING ON
                                </div>
                                <textarea
                                    required
                                    value={plainText}
                                    onChange={(e) => setPlainText(e.target.value)}
                                    className="w-full min-h-[400px] text-sm font-medium leading-relaxed outline-none resize-none placeholder:text-[#4B87F8]/10 text-[#4B87F8]"
                                    placeholder="Type your content here. Double spaces for new paragraphs. Start lines with '- ' for bullets. Use CAPS for subheadings..."
                                ></textarea>
                                <div className="mt-4 pt-4 border-t border-[#4B87F8]/5 flex items-center justify-between">
                                    <span className="text-[8px] font-bold text-[#4B87F8]/20 uppercase tracking-widest">{plainText.length} Characters</span>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Module */}
                        <div className="lg:col-span-4 flex flex-col gap-8">
                            {/* Thumbnail */}
                            <div className="bg-white border-2 border-[#4B87F8]/10 p-6 md:p-8 shadow-[8px_8px_0_0_#B0E0E6]/20 rounded-[2rem]">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] mb-6 block opacity-40 text-[#4B87F8]">Cover Image</label>
                                <div
                                    className={`relative h-48 border-2 border-dashed border-[#4B87F8]/20 flex items-center justify-center cursor-pointer hover:bg-[#B0E0E6]/5 transition-all group overflow-hidden rounded-xl ${imagePreview ? 'border-none' : ''}`}
                                    onClick={() => document.getElementById('blog-image').click()}
                                >
                                    {imagePreview ? (
                                        <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                                    ) : (
                                        <div className="flex flex-col items-center gap-3">
                                            <ImageIcon className="text-[#4B87F8]/20 transition-colors group-hover:text-[#FFD700]" size={32} />
                                            <span className="text-[9px] font-black uppercase tracking-widest text-[#4B87F8]/20">Upload Image</span>
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        id="blog-image"
                                        hidden
                                        onChange={handleImageChange}
                                        accept="image/*"
                                    />
                                </div>
                            </div>

                            {/* Tags */}
                            <div className="bg-white border-2 border-[#4B87F8]/10 p-6 md:p-8 shadow-[8px_8px_0_0_#B0E0E6]/20 rounded-[2rem]">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 block opacity-40 text-[#4B87F8]">Topic Tags</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={tags}
                                        onChange={(e) => setTags(e.target.value)}
                                        className="w-full bg-[#B0E0E6]/5 border-2 border-[#4B87F8]/10 p-4 font-black uppercase tracking-widest text-[10px] outline-none focus:border-[#4B87F8] rounded-xl text-[#4B87F8]"
                                        placeholder="REACT, AI, CODING..."
                                    />
                                    <Tag className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4B87F8]/20" size={14} />
                                </div>
                                <p className="mt-4 text-[8px] font-bold text-[#4B87F8]/20 uppercase tracking-widest leading-relaxed">
                                    Separate tags with commas.
                                </p>
                            </div>

                            {/* Main Publish Action */}
                            <button
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                                className="w-full bg-[#4B87F8] text-white py-6 font-black uppercase tracking-[0.4em] text-xs shadow-[10px_10px_0_0_#B0E0E6] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-50 rounded-2xl"
                            >
                                {isSubmitting ? 'PUBLISHING...' : 'PUBLISH ARTICLE'}
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="preview"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="max-w-4xl mx-auto"
                    >
                        <div className="bg-white border-[4px] border-[#4B87F8]/10 p-6 md:p-16 lg:p-20 shadow-[15px_15px_0_0_#B0E0E6]/20 rounded-[3rem]">
                            <div className="flex items-center gap-2 mb-8">
                                <div className="px-3 py-1 bg-[#4B87F8] text-white text-[8px] font-black tracking-[0.4em] uppercase rounded-md">Article Preview</div>
                            </div>

                            {title ? (
                                <h1 className="text-3xl md:text-6xl font-black uppercase italic tracking-tighter leading-none mb-10 text-[#4B87F8]">
                                    {title}
                                </h1>
                            ) : (
                                <h1 className="text-3xl md:text-6xl font-black uppercase italic tracking-tighter leading-none mb-10 text-[#4B87F8]/10">
                                    POST TITLE GOES HERE
                                </h1>
                            )}

                            {imagePreview && (
                                <div className="mb-12 border-2 border-[#4B87F8]/10 shadow-[8px_8px_0_0_#B0E0E6]/10 rounded-2xl overflow-hidden">
                                    <img src={imagePreview} className="w-full h-auto" alt="Preview" />
                                </div>
                            )}

                            <div
                                className="prose prose-sm md:prose-base max-w-none preview-content"
                                dangerouslySetInnerHTML={{ __html: formatContent(plainText) || '<p style="color: #4B87F833; font-style: italic">No content provided yet...</p>' }}
                            ></div>

                            <div className="mt-16 pt-10 border-t-2 border-[#4B87F8]/5 flex justify-center">
                                <button
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                    className="bg-[#FFD700] text-[#4B87F8] px-12 py-5 font-black uppercase tracking-[0.4em] text-sm shadow-[10px_10px_0_0_#4B87F8] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-50 rounded-2xl border-2 border-white"
                                >
                                    {isSubmitting ? 'PUBLISHING...' : 'CONFIRM & PUBLISH'}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
                .preview-content li { list-style-type: none; position: relative; }
                .preview-content li::before { content: "•"; position: absolute; left: -20px; color: #FFD700; font-weight: 900; }
            `}</style>
        </div>
    );
};

export default PublishBlog;
