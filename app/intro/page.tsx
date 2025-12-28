"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function IntroPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3 border-b pb-4 border-slate-200 dark:border-slate-700">
        <BookOpen className="w-8 h-8 text-industrial-600 dark:text-industrial-400" />
        {t('intro.title')}
      </h2>
      <div className="prose prose-lg prose-slate dark:prose-invert max-w-none bg-white dark:bg-slate-800 p-10 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 leading-relaxed">
        <p className="mb-6 text-slate-700 dark:text-slate-300">
          {t('intro.desc1')}
        </p>
        <p className="text-slate-700 dark:text-slate-300">
          {t('intro.desc2')}
        </p>
      </div>
    </div>
  );
}
