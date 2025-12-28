"use client";

import { motion } from "framer-motion";
import { TabletSmartphone, FlaskConical, Server } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function QualityInWorkOrderFlow() {
  const { t } = useLanguage();

  const steps = [
    {
      title: t('quality.wo_flow.step1'),
      icon: <TabletSmartphone className="w-6 h-6 text-white" />,
      color: "bg-slate-600",
      desc: "Shop Floor App"
    },
    {
      title: t('quality.wo_flow.step2'),
      icon: <FlaskConical className="w-6 h-6 text-white" />,
      color: "bg-purple-600",
      desc: "Quality Module"
    },
    {
      title: t('quality.wo_flow.step3'),
      icon: <Server className="w-6 h-6 text-white" />,
      color: "bg-industrial-600",
      desc: "Odoo Backend"
    }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-700">
      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
        {t('quality.wo_flow.title')}
      </h3>

      <div className="relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 dark:bg-slate-700 -translate-y-1/2 z-0 hidden md:block"></div>
        
        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-600 text-center group hover:-translate-y-1 transition-transform"
            >
              <div className={`w-14 h-14 rounded-2xl ${step.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                {step.icon}
              </div>
              <h4 className="font-bold text-slate-800 dark:text-white mb-1">{step.title}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
