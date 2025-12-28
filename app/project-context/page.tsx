"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, Users, FileCheck, Target, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function ProjectContextPage() {
    const { t, language } = useLanguage();

    return (
        <div className="max-w-5xl mx-auto px-6 py-16">
            {/* Page Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                    {t('context.title')}
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    {t('context.subtitle')}
                </p>
            </motion.div>

            {/* Partners Section - Logos Side by Side */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden mb-12"
            >
                <div className="bg-gradient-to-r from-industrial-600 to-industrial-700 p-6 text-center">
                    <h2 className="text-xl font-bold text-white">{t('context.partners.title')}</h2>
                </div>

                <div className="p-8">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        {/* elblasy.app */}
                        <div className="text-center p-6 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                            <div className="w-32 h-32 mx-auto mb-4 relative bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm">
                                <Image
                                    src="/images/elblasy.png"
                                    alt="elblasy.app Logo"
                                    fill
                                    className="object-contain p-2"
                                />
                            </div>
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">elblasy.app</h3>
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-industrial-100 dark:bg-industrial-900/30 rounded-full mb-4">
                                <Building2 className="w-4 h-4 text-industrial-600 dark:text-industrial-400" />
                                <span className="text-sm font-medium text-industrial-700 dark:text-industrial-300">
                                    {t('context.partners.executor')}
                                </span>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                {t('context.partners.executor_desc')}
                            </p>
                        </div>

                        {/* 4M Coatings */}
                        <div className="text-center p-6 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                            <div className="w-32 h-32 mx-auto mb-4 relative bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm">
                                <Image
                                    src="/images/4mcoatings-logo.png"
                                    alt="4M Coatings Logo"
                                    fill
                                    className="object-contain p-2"
                                />
                            </div>
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">4M Coatings</h3>
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mb-4">
                                <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                                    {t('context.partners.factory')}
                                </span>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                {t('context.partners.factory_desc')}
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Study Outcome - Data Collection */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="bg-gradient-to-r from-emerald-900/40 to-teal-900/40 rounded-2xl p-6 border border-emerald-500/30"
            >
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-emerald-500/20 rounded-xl shrink-0">
                        <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="font-bold text-emerald-300 text-lg mb-2">
                            {t('context.outcome.title')}
                        </h3>
                        <p className="text-emerald-100/80 text-sm leading-relaxed">
                            {t('context.outcome.desc')}
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Study Nature */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 border border-blue-100 dark:border-blue-800 mb-8"
            >
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-800/30 rounded-xl shrink-0">
                        <FileCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                        <h3 className="font-bold text-blue-900 dark:text-blue-300 text-lg mb-3">
                            {t('context.nature.title')}
                        </h3>
                        <ul className="space-y-2 text-blue-800 dark:text-blue-200 text-sm">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></span>
                                {t('context.nature.point1')}
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></span>
                                {t('context.nature.point2')}
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></span>
                                {t('context.nature.point3')}
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></span>
                                {t('context.nature.point4')}
                            </li>
                        </ul>
                    </div>
                </div>
            </motion.div>

            {/* Scope Clarification */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-8 border border-amber-100 dark:border-amber-800 mb-8"
            >
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-amber-100 dark:bg-amber-800/30 rounded-xl shrink-0">
                        <Target className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                        <h3 className="font-bold text-amber-900 dark:text-amber-300 text-lg mb-3">
                            {t('context.scope.title')}
                        </h3>
                        <ul className="space-y-2 text-amber-800 dark:text-amber-200 text-sm">
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                                {t('context.scope.point1')}
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                                {t('context.scope.point2')}
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                                {t('context.scope.point3')}
                            </li>
                        </ul>
                    </div>
                </div>
            </motion.div>

            {/* Disclaimer */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-slate-900 dark:bg-slate-950 text-white rounded-2xl p-8"
            >
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-slate-800 rounded-xl shrink-0">
                        <AlertTriangle className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg mb-3">{t('context.disclaimer.title')}</h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            {t('context.disclaimer.text')}
                        </p>
                    </div>
                </div>
            </motion.div>

        </div>
    );
}
