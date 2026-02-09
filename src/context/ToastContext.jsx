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

// Tactical Toast Component
const CustomToast = ({ toast, onRemove }) => {
    const { id, type, message, duration = 4000 } = toast;

    const typeConfigs = {
        success: {
            color: "#22c55e",
            icon: <ShieldCheck size={18} />,
            label: "SYNC_COMPLETE",
            id: "0x7E12"
        },
        error: {
            color: "#D84040",
            icon: <XOctagon size={18} />,
            label: "TRANSMISSION_ERROR",
            id: "0xE901"
        },
        warning: {
            color: "#f59e0b",
            icon: <AlertTriangle size={18} />,
            label: "SYSTEM_CAUTION",
            id: "0xA442"
        },
        info: {
            color: "#06b6d4",
            icon: <Activity size={18} />,
            label: "NODAL_METADATA",
            id: "0xBC05"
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
            {/* Glow Backdrop */}
            <div
                className="absolute inset-0 blur-xl opacity-20 rounded-xl"
                style={{ backgroundColor: config.color }}
            ></div>

            {/* Industrial Card */}
            <div
                className="relative bg-[#1D1616] border-[1.5px] p-4 pr-10 rounded-xl flex items-start gap-4 shadow-2xl overflow-hidden min-w-[320px] max-w-md"
                style={{ borderColor: `${config.color}22` }}
            >
                {/* Visual Scanner line */}
                <div
                    className="absolute left-0 top-0 bottom-0 w-1"
                    style={{ backgroundColor: config.color }}
                ></div>

                <div
                    className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center border border-white/5 bg-white/[0.02]"
                    style={{ color: config.color }}
                >
                    {config.icon}
                </div>

                <div className="flex-1 space-y-1.5 pt-0.5">
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] font-black uppercase tracking-[0.3em] italic" style={{ color: config.color }}>
                            {config.label}
                        </span>
                        <div className="w-1 h-1 rounded-full bg-white/10"></div>
                        <span className="text-[8px] font-bold text-white/30 uppercase tracking-widest">
                            ID: {config.id}__{id.slice(-4).toUpperCase()}
                        </span>
                    </div>

                    <p className="text-[11px] font-bold text-white leading-relaxed tracking-wide">
                        {message}
                    </p>
                </div>

                <button
                    onClick={onRemove}
                    className="absolute top-3 right-3 text-white/20 hover:text-white transition-colors"
                >
                    <X size={14} />
                </button>

                {/* Scanline Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent w-full h-[50%] animate-toast-scan pointer-events-none"></div>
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
