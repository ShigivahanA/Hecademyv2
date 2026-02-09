import React, { useState, useEffect } from 'react';
import { Star, Zap, Activity } from 'lucide-react';

/**
 * Rating Component - V.05_TACTICAL_EVAL
 * @description A high-fidelity nodal feedback component for sequence performance evaluation.
 */
const Rating = ({ initialRating, onRate, size = 18, interactive = true }) => {
    const [rating, setRating] = useState(initialRating || 0);
    const [hover, setHover] = useState(0);

    const handleRating = (value) => {
        if (!interactive) return;
        setRating(value);
        if (onRate) onRate(value);
    };

    useEffect(() => {
        setRating(initialRating || 0);
    }, [initialRating]);

    return (
        <div className="flex items-center gap-1.5 group/rating">
            {Array.from({ length: 5 }, (_, index) => {
                const nodeValue = index + 1;
                const isActive = nodeValue <= (hover || rating);
                const isSaved = nodeValue <= rating;

                return (
                    <button
                        key={index}
                        type="button"
                        disabled={!interactive}
                        onMouseEnter={() => interactive && setHover(nodeValue)}
                        onMouseLeave={() => interactive && setHover(0)}
                        onClick={() => handleRating(nodeValue)}
                        className={`relative transition-all duration-300 transform outline-none 
                            ${interactive ? 'cursor-pointer hover:scale-125 active:scale-95' : 'cursor-default'}
                        `}
                    >
                        {/* 🌟 Glow Effect for active nodes */}
                        {isActive && (
                            <div className={`absolute inset-[-4px] blur-md rounded-full transition-all duration-500 
                                ${isSaved ? 'bg-[#D84040]/20' : 'bg-[#D84040]/10'}
                            `}></div>
                        )}

                        <Star
                            size={size}
                            className={`transition-all duration-500 relative z-10 
                                ${isActive
                                    ? 'fill-[#D84040] text-[#D84040] drop-shadow-[0_0_8px_rgba(216,64,64,0.5)]'
                                    : 'fill-transparent text-gray-400 group-hover/rating:text-gray-500'
                                }
                            `}
                            strokeWidth={isActive ? 1.5 : 2}
                        />

                        {/* ⚡ Micro-indicator for high-fidelity feel */}
                        {isSaved && nodeValue === rating && interactive && (
                            <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#D84040] rounded-full animate-ping opacity-20"></div>
                        )}
                    </button>
                );
            })}

            {/* 📟 Tactical Readout (Optional/Conditional) */}
            {interactive && rating > 0 && (
                <div className="ml-3 flex items-center gap-2 px-3 py-1 bg-[#1D1616] border border-white/5 rounded-lg animate-in fade-in slide-in-from-left-2 duration-500">
                    <div className="w-1 h-1 rounded-full bg-[#D84040] animate-pulse"></div>
                    <span className="text-[8px] font-black text-[#D84040] uppercase tracking-widest italic">Node_Staged: {rating}.0</span>
                </div>
            )}
        </div>
    );
};

export default Rating;