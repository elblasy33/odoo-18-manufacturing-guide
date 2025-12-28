"use client";

import { motion } from "framer-motion";
import { Microscope, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function QualityLifecycleSection() {
  const { t, dir } = useLanguage();
  const isRtl = dir === 'rtl';
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const steps = [
    {
      key: "iqc",
      color: "bg-blue-500",
      lightColor: "bg-blue-50 dark:bg-blue-900/20",
      borderColor: "border-blue-200 dark:border-blue-800",
      textColor: "text-blue-700 dark:text-blue-300"
    },
    {
      key: "ipqc",
      color: "bg-amber-500",
      lightColor: "bg-amber-50 dark:bg-amber-900/20",
      borderColor: "border-amber-200 dark:border-amber-800",
      textColor: "text-amber-700 dark:text-amber-300"
    },
    {
      key: "fqc",
      color: "bg-emerald-500",
      lightColor: "bg-emerald-50 dark:bg-emerald-900/20",
      borderColor: "border-emerald-200 dark:border-emerald-800",
      textColor: "text-emerald-700 dark:text-emerald-300"
    }
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-2">
        <Microscope className="w-6 h-6 text-industrial-600 dark:text-industrial-400" />
        {t('quality.lifecycle.title')}
      </h3>

      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((step, idx) => (
          <div key={step.key} className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className={`p-6 rounded-xl border ${step.borderColor} ${step.lightColor} h-full relative z-10`}
            >
              <div className={`w-10 h-10 rounded-full ${step.color} text-white flex items-center justify-center font-bold text-lg mb-4 shadow-lg`}>
                {idx + 1}
              </div>
              <h4 className={`text-lg font-bold mb-3 ${step.textColor}`}>
                {t(`quality.lifecycle.${step.key}`)}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(`quality.lifecycle.${step.key}.desc`)}
              </p>
            </motion.div>
            
            {idx < steps.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-4 z-0 transform -translate-y-1/2 rtl:right-auto rtl:-left-4 rtl:rotate-180">
                <ArrowRight className="w-8 h-8 text-slate-300 dark:text-slate-600" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
