import React, { useState, useEffect } from 'react';
import { Star, Award } from 'lucide-react';

const Rating = ({ initialRating, onRate, size = 20, interactive = true }) => {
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
        <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-2 p-3 bg-[#4B87F8]/5 rounded-[2rem] border border-[#4B87F8]/10 shadow-sm px-6 backdrop-blur-md">
                {Array.from({ length: 5 }, (_, index) => {
                    const nodeValue = index + 1;
                    const isActive = nodeValue <= (hover || rating);
                    const isFull = nodeValue <= rating;

                    return (
                        <button
                            key={index}
                            type="button"
                            disabled={!interactive}
                            onMouseEnter={() => interactive && setHover(nodeValue)}
                            onMouseLeave={() => interactive && setHover(0)}
                            onClick={() => handleRating(nodeValue)}
                            className={`relative p-2 transition-all duration-500 transform outline-none group/star
                                ${interactive ? 'cursor-pointer hover:scale-125' : 'cursor-default'}
                            `}
                        >
                            {/* Ambient Glow */}
                            {isActive && (
                                <div className={`absolute inset-0 blur-xl rounded-full transition-all duration-700 opacity-60
                                    ${isFull ? 'bg-[#FFD700]' : 'bg-[#4B87F8]/40'}
                                `}></div>
                            )}

                            <Star
                                size={size}
                                className={`transition-all duration-500 relative z-10 
                                    ${isActive
                                        ? 'fill-[#FFD700] text-[#FFD700] drop-shadow-[0_0_12px_rgba(255,215,0,0.6)]'
                                        : 'fill-transparent text-[#4B87F8]/20 group-hover/star:text-[#4B87F8]/50'
                                    }
                                `}
                                strokeWidth={isActive ? 1.5 : 2}
                            />

                            {/* Particle Effect on Hover */}
                            {interactive && nodeValue === hover && (
                                <div className="absolute inset-0 pointer-events-none">
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#FFD700] rounded-full animate-ping"></div>
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>

            {interactive && (
                <div className="flex flex-col items-center gap-2">
                    <p className="text-[10px] font-black text-[#4B87F8]/40 uppercase tracking-[0.4em] italic leading-none">
                        {rating > 0 ? 'Selection Success' : 'Awaiting Selection'}
                    </p>
                    {rating > 0 && (
                        <div className="flex items-center gap-3 px-5 py-2 bg-white border-2 border-[#4B87F8]/10 rounded-2xl shadow-xl animate-in fade-in zoom-in duration-500">
                            <Award size={14} className="text-[#FFD700] fill-current" />
                            <span className="text-sm font-black text-[#4B87F8] italic uppercase tracking-tighter leading-none">
                                Score: <span className="text-[#FFD700]">{rating}.0</span> / 5.0
                            </span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Rating;
