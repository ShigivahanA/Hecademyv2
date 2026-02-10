import React, { createContext, useContext, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ShieldCheck,
    XOctagon,
    AlertTriangle,
    Activity,
    Terminal,
    X,
    Zap,
    Cpu
} from "lucide-react";

const ToastContext = createContext(null);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
};

// Premium Notification Component
const CustomToast = ({ toast, onRemove }) => {
    const { id, type, message, duration = 4000 } = toast;

    const typeConfigs = {
        success: {
            color: "#4B87F8",
            icon: <ShieldCheck size={18} />,
            label: "Success",
            bgColor: "rgba(75, 135, 248, 0.05)"
        },
        error: {
            color: "#ef4444",
            icon: <XOctagon size={18} />,
            label: "Alert",
            bgColor: "rgba(239, 68, 68, 0.05)"
        },
        warning: {
            color: "#FFD700",
            icon: <AlertTriangle size={18} />,
            label: "Caution",
            bgColor: "rgba(255, 215, 0, 0.05)"
        },
        info: {
            color: "#B0E0E6",
            icon: <Activity size={18} />,
            label: "Update",
            bgColor: "rgba(176, 224, 230, 0.1)"
        }
    };

    const config = typeConfigs[type] || typeConfigs.info;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="group relative"
        >
            {/* Premium Card */}
            <div
                className="relative bg-white border-2 p-5 pr-12 rounded-3xl flex items-center gap-5 shadow-[0_20px_40px_-15px_rgba(75,135,248,0.15)] overflow-hidden min-w-[340px] max-w-md"
                style={{ borderColor: `${config.color}22` }}
            >
                {/* Left Accent */}
                <div
                    className="absolute left-0 top-0 bottom-0 w-1.5"
                    style={{ backgroundColor: config.color }}
                ></div>

                <div
                    className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center border-2 border-transparent transition-all duration-500"
                    style={{ backgroundColor: config.bgColor, color: config.color }}
                >
                    {config.icon}
                </div>

                <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]" style={{ color: config.color }}>
                            {config.label}
                        </span>
                        <div className="w-1 h-1 rounded-full opacity-20" style={{ backgroundColor: config.color }}></div>
                        <span className="text-[8px] font-bold opacity-30 uppercase tracking-widest text-[#4B87F8]">
                            Hecademy Status
                        </span>
                    </div>

                    <p className="text-[12px] font-bold text-[#4B87F8]/80 leading-snug tracking-tight">
                        {message}
                    </p>
                </div>

                <button
                    onClick={onRemove}
                    className="absolute top-4 right-4 text-[#4B87F8]/20 hover:text-[#4B87F8] hover:bg-[#B0E0E6]/10 p-1.5 rounded-lg transition-all"
                >
                    <X size={16} />
                </button>

                {/* Subtle Shine Effect */}
                <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:left-[100%] transition-all duration-1000"></div>
            </div>
        </motion.div>
    );
};

// Global toast object for direct imports (compatible with react-toastify usage)
let toastInstance = {
    success: (msg) => { console.warn("Toast system not initialized"); },
    error: (msg) => { console.warn("Toast system not initialized"); },
    warning: (msg) => { console.warn("Toast system not initialized"); },
    info: (msg) => { console.warn("Toast system not initialized"); }
};

export const toast = toastInstance;

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);
    const toastTimeoutRefs = useRef({});

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
        if (toastTimeoutRefs.current[id]) {
            clearTimeout(toastTimeoutRefs.current[id]);
            delete toastTimeoutRefs.current[id];
        }
    }, []);

    const showToast = useCallback((message, type = "info", duration = 4000) => {
        const id = Math.random().toString(36).substr(2, 9);

        setToasts((prev) => [...prev, { id, message, type, duration }]);

        if (duration !== Infinity) {
            const timeout = setTimeout(() => {
                removeToast(id);
            }, duration);
            toastTimeoutRefs.current[id] = timeout;
        }

        return id;
    }, [removeToast]);

    // Assign to global instance for direct imports
    React.useEffect(() => {
        toastInstance.success = (msg) => showToast(msg, "success");
        toastInstance.error = (msg) => showToast(msg, "error");
        toastInstance.warning = (msg) => showToast(msg, "warning");
        toastInstance.info = (msg) => showToast(msg, "info");
        toastInstance.custom = (msg, type) => showToast(msg, type);
    }, [showToast]);

    // Compatibility helper for standard toast calls
    const toastApi = {
        success: (msg) => showToast(msg, "success"),
        error: (msg) => showToast(msg, "error"),
        warning: (msg) => showToast(msg, "warning"),
        info: (msg) => showToast(msg, "info"),
        custom: (msg, type) => showToast(msg, type)
    };

    return (
        <ToastContext.Provider value={toastApi}>
            {children}

            {/* Toast Container */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[99999] flex flex-col items-center gap-4 pointer-events-none">
                <AnimatePresence initial={false}>
                    {toasts.map((toast) => (
                        <div key={toast.id} className="pointer-events-auto">
                            <CustomToast
                                toast={toast}
                                onRemove={() => removeToast(toast.id)}
                            />
                        </div>
                    ))}
                </AnimatePresence>
            </div>

            <style>{`
        @keyframes toast-scan {
          from { transform: translateY(-100%); }
          to { transform: translateY(200%); }
        }
        .animate-toast-scan {
          animation: toast-scan 4s linear infinite;
        }
      `}</style>
        </ToastContext.Provider>
    );
};
