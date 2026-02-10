import React, { useContext, useState, useEffect, useRef } from 'react';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import { toast } from '../../context/ToastContext';
import { Terminal, Loader2, ArrowRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const VerifyOtp = () => {
    const { backendUrl, setToken, navigate, token } = useContext(AppContext);
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const inputRefs = useRef([]);
    const location = useLocation();
    const email = location.state?.email;

    useEffect(() => {
        if (!email) navigate('/signup');
        if (token) navigate('/');
    }, [email, token]);

    const handleChange = (index, value) => {
        if (isNaN(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        const otpValue = otp.join('');
        if (otpValue.length < 6) return toast.error("Verification Code Required");

        setLoading(true);
        try {
            const { data } = await axios.post(backendUrl + '/api/auth/verify-otp', { email, otp: otpValue });
            if (data.success) {
                setToken(data.token);
                localStorage.setItem('token', data.token);
                toast.success("Account Verified. Please complete your profile.");
                navigate('/profile');
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 md:p-8 bg-[#B0E0E6]">
            <div className="relative w-full max-w-md bg-white border-[3px] border-[#4B87F8] shadow-[12px_12px_0_0_#FFD700] rounded-3xl overflow-hidden transition-all duration-300">
                <div className="bg-[#4B87F8] p-4 md:p-5 flex items-center justify-between border-b-[3px] border-[#4B87F8]">
                    <div className="flex items-center gap-3">
                        <Terminal size={20} className="text-white animate-pulse" />
                        <span className="text-[10px] md:text-[11px] font-black text-white uppercase tracking-[0.4em]">Identity Check</span>
                    </div>
                </div>

                <div className="p-6 md:p-10">
                    <div className="mb-10">
                        <h2 className="text-3xl md:text-4xl font-black text-[#1D1616] uppercase italic tracking-tighter leading-none mb-3">Email Verification</h2>
                        <p className="text-[10px] md:text-[11px] font-bold text-[#4B87F8]/60 uppercase tracking-[0.2em] leading-relaxed">Enter the 6-digit code sent to <span className="text-[#4B87F8] font-black">{email}</span></p>
                    </div>

                    <form onSubmit={onSubmitHandler} className="space-y-10">
                        <div className="flex justify-between gap-2 md:gap-3">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) => (inputRefs.current[index] = el)}
                                    type="text"
                                    maxLength="1"
                                    value={digit}
                                    onChange={(e) => handleChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    className="w-full h-14 md:h-16 bg-[#B0E0E6]/10 border-[3px] border-[#4B87F8]/10 focus:border-[#4B87F8] text-center text-xl md:text-2xl font-black text-[#4B87F8] outline-none transition-all rounded-xl"
                                />
                            ))}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full py-5 bg-[#4B87F8] border-[3px] border-white text-white text-[13px] font-black uppercase tracking-[0.4em] italic shadow-[8px_8px_0_0_#FFD700] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-50 mt-4 active:scale-[0.98] rounded-xl"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-3">
                                {loading ? <Loader2 className="animate-spin" size={18} /> : (
                                    <>
                                        Verify Identity
                                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </span>
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t-[3px] border-[#4B87F8]/10 text-center">
                        <p className="text-[11px] font-bold text-[#4B87F8]/40 uppercase tracking-widest">
                            Didn't receive code? <button onClick={() => toast.info("Please check your email inbox.")} className="text-[#4B87F8] font-black hover:underline cursor-pointer uppercase">Resend Code</button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VerifyOtp;
