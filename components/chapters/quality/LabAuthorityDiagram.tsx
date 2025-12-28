"use client";

import { motion } from "framer-motion";
import { GitMerge, XCircle, CheckCircle, RotateCcw } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function LabAuthorityDiagram() {
  const { t } = useLanguage();

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-industrial-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <h3 className="text-2xl font-bold mb-10 relative z-10 flex items-center gap-2">
        <GitMerge className="w-6 h-6 text-industrial-400" />
        {t('quality.lab_authority.title')}
      </h3>

      <div className="grid md:grid-cols-3 gap-8 items-center relative z-10">
        
        {/* Production Flow */}
        <div className="text-center">
          <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 mb-4">
            <span className="font-bold text-slate-300">{t('quality.lab_authority.prod_flow')}</span>
          </div>
          <div className="h-12 w-0.5 bg-slate-700 mx-auto"></div>
          <div className="w-4 h-4 rounded-full bg-slate-700 mx-auto"></div>
        </div>

        {/* Lab Gate */}
        <motion.div 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="bg-industrial-600 p-6 rounded-full w-40 h-40 flex flex-col items-center justify-center border-4 border-industrial-400 shadow-2xl shadow-industrial-500/30 mx-auto"
        >
          <span className="font-bold text-lg text-center">{t('quality.lab_authority.lab_gate')}</span>
          <span className="text-xs text-industrial-200 mt-1">Quality Check</span>
        </motion.div>

        {/* Decisions */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 bg-emerald-500/20 p-3 rounded-lg border border-emerald-500/30">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <span className="text-sm font-bold text-emerald-300">{t('quality.lab_authority.decision_pass')}</span>
            <span className="text-xs text-emerald-400/60 ml-auto">&rarr; Next WO</span>
          </div>

          <div className="flex items-center gap-3 bg-amber-500/20 p-3 rounded-lg border border-amber-500/30">
            <RotateCcw className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-bold text-amber-300">{t('quality.lab_authority.decision_rework')}</span>
            <span className="text-xs text-amber-400/60 ml-auto">&rarr; New WO</span>
          </div>

          <div className="flex items-center gap-3 bg-red-500/20 p-3 rounded-lg border border-red-500/30">
            <XCircle className="w-5 h-5 text-red-400" />
            <span className="text-sm font-bold text-red-300">{t('quality.lab_authority.decision_fail')}</span>
            <span className="text-xs text-red-400/60 ml-auto">&rarr; Scrap</span>
          </div>
        </div>

      </div>
    </div>
  );
}
