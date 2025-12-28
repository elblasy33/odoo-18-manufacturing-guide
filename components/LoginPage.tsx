"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, User, Eye, EyeOff, Factory, Sparkles, ChevronDown } from "lucide-react";
import Image from "next/image";

interface LoginPageProps {
    onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        // Simulate loading
        await new Promise(resolve => setTimeout(resolve, 800));

        if (username === "4m" && password === "4m") {
            onLogin();
        } else {
            setError("اسم المستخدم أو كلمة المرور غير صحيحة");
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 overflow-hidden relative">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-industrial-600/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-5">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 w-full max-w-lg"
            >
                {/* Login Card */}
                <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">

                    {/* Header */}
                    <div className="bg-gradient-to-br from-industrial-600 to-industrial-700 p-8 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIiAvPjwvc3ZnPg==')]"></div>

                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", delay: 0.2 }}
                            className="relative"
                        >
                            <div className="w-20 h-20 mx-auto bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 border border-white/20">
                                <Factory className="w-10 h-10 text-white" />
                            </div>
                            <h1 className="text-2xl font-bold text-white mb-2">دليل تصنيع Odoo 18</h1>
                            <p className="text-industrial-100 text-sm">دراسة ميدانية شاملة لدورة التصنيع</p>
                        </motion.div>
                    </div>

                    {/* Logos */}
                    <div className="flex items-center justify-center gap-8 py-6 border-b border-slate-800 bg-slate-900/50">
                        <div className="text-center">
                            <div className="w-16 h-16 relative mx-auto bg-slate-800 rounded-xl p-2">
                                <Image src="/images/elblasy.png" alt="elblasy.app" fill className="object-contain p-1" />
                            </div>
                            <span className="text-xs text-slate-400 mt-2 block">الجهة المنفذة</span>
                        </div>
                        <div className="text-slate-600">
                            <Sparkles className="w-5 h-5" />
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 relative mx-auto bg-slate-800/50 rounded-xl p-2 border border-slate-700">
                                <Image src="/images/4mcoatings-logo.png" alt="4M Coatings" fill className="object-contain p-1" />
                            </div>
                            <span className="text-xs text-slate-400 mt-2 block">المصنع الشريك</span>
                        </div>
                    </div>

                    {/* Study Summary Toggle */}
                    <button
                        onClick={() => setShowDetails(!showDetails)}
                        className="w-full py-4 px-6 text-sm text-slate-400 hover:text-slate-300 transition-colors flex items-center justify-center gap-2 border-b border-slate-800/50"
                    >
                        <span>ملخص الدراسة</span>
                        <motion.div animate={{ rotate: showDetails ? 180 : 0 }}>
                            <ChevronDown className="w-4 h-4" />
                        </motion.div>
                    </button>

                    <AnimatePresence>
                        {showDetails && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="px-6 py-4 bg-slate-800/30 text-sm space-y-3 text-slate-300 leading-relaxed">
                                    <p>
                                        <strong className="text-industrial-400">الهدف:</strong> بناء دورة تصنيع كاملة على Odoo 18، من استلام المواد الخام حتى تعبئة المنتج النهائي.
                                    </p>
                                    <p>
                                        <strong className="text-industrial-400">المنهجية:</strong> دراسة ميدانية فعلية لعمليات التصنيع في مصنع الدهانات، مع التركيز على الفصل بين أمر التصنيع (MO) وأمر التشغيل (WO).
                                    </p>
                                    <p>
                                        <strong className="text-industrial-400">النطاق:</strong> دورة التصنيع فقط (تصنيع المعجون، المنتج النهائي، التتبع، التكاليف، الجودة).
                                    </p>
                                    <p className="text-amber-400/80 text-xs">
                                        ⚠️ المسار المعروض يمثل رؤية مقترحة قابلة للتعديل.
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="p-8 space-y-6">
                        <div className="space-y-4">
                            {/* Username */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">اسم المستخدم</label>
                                <div className="relative">
                                    <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 px-12 text-white placeholder-slate-500 focus:outline-none focus:border-industrial-500 focus:ring-2 focus:ring-industrial-500/20 transition-all"
                                        placeholder="أدخل اسم المستخدم"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">كلمة المرور</label>
                                <div className="relative">
                                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 px-12 text-white placeholder-slate-500 focus:outline-none focus:border-industrial-500 focus:ring-2 focus:ring-industrial-500/20 transition-all"
                                        placeholder="أدخل كلمة المرور"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Error Message */}
                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm py-3 px-4 rounded-xl text-center"
                                >
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-gradient-to-r from-industrial-600 to-industrial-500 hover:from-industrial-500 hover:to-industrial-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-industrial-600/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <Lock className="w-5 h-5" />
                                    <span>دخول</span>
                                </>
                            )}
                        </button>
                    </form>

                    {/* Footer */}
                    <div className="px-8 pb-6 text-center">
                        <p className="text-xs text-slate-500">
                            © 2024 elblasy.app - دراسة تعاونية مع 4M Coatings
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
