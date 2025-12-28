"use client";

import { motion } from "framer-motion";
import { Microscope } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import QualityLifecycleSection from "./quality/QualityLifecycleSection";
import LabAuthorityDiagram from "./quality/LabAuthorityDiagram";
import QualityInWorkOrderFlow from "./quality/QualityInWorkOrderFlow";
import PaintLabMetricsCharts from "./quality/PaintLabMetricsCharts";
import QualityDecisionExamples from "./quality/QualityDecisionExamples";

export default function QualityChapter() {
  const { t } = useLanguage();

  return (
    <section>
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3 border-b pb-4 border-slate-200 dark:border-slate-700">
        <Microscope className="w-8 h-8 text-industrial-600 dark:text-industrial-400" />
        {t('quality.title')}
      </h2>

      <div className="space-y-16">

        {/* Intro */}
        <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 bg-blue-50 dark:bg-blue-900/20 p-8 rounded-2xl border border-blue-100 dark:border-blue-800">
          <p className="font-medium text-blue-900 dark:text-blue-100">
            {t('quality.intro')}
          </p>
        </div>

        {/* 1. Lifecycle */}
        <QualityLifecycleSection />

        {/* 2. Lab Authority Diagram */}
        <LabAuthorityDiagram />

        {/* 3. WO Flow */}
        <QualityInWorkOrderFlow />

        {/* 4. Charts */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t('quality.metrics.title')}
          </h3>
          <PaintLabMetricsCharts />
        </div>

        {/* 5. Real Examples */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t('quality.examples.title')}
          </h3>
          <QualityDecisionExamples />
        </div>

        {/* 6. Control Point Types - NEW */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">{t('quality.cp.title')}</h3>
          </div>
          <div className="p-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-5 rounded-xl border border-blue-100 dark:border-blue-800 text-center">
                <div className="text-3xl mb-3">📋</div>
                <p className="text-sm font-medium text-blue-800 dark:text-blue-200">{t('quality.cp.instructions')}</p>
              </div>
              <div className="bg-emerald-50 dark:bg-emerald-900/20 p-5 rounded-xl border border-emerald-100 dark:border-emerald-800 text-center">
                <div className="text-3xl mb-3">✅</div>
                <p className="text-sm font-medium text-emerald-800 dark:text-emerald-200">{t('quality.cp.passfail')}</p>
              </div>
              <div className="bg-amber-50 dark:bg-amber-900/20 p-5 rounded-xl border border-amber-100 dark:border-amber-800 text-center">
                <div className="text-3xl mb-3">📏</div>
                <p className="text-sm font-medium text-amber-800 dark:text-amber-200">{t('quality.cp.measure')}</p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-5 rounded-xl border border-purple-100 dark:border-purple-800 text-center">
                <div className="text-3xl mb-3">📸</div>
                <p className="text-sm font-medium text-purple-800 dark:text-purple-200">{t('quality.cp.picture')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 7. Control Point Configuration */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-8 shadow-xl">
          <h3 className="text-xl font-bold mb-6">{t('quality.cp.config.title')}</h3>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
              <p className="text-sm">{t('quality.cp.config.product')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
              <p className="text-sm">{t('quality.cp.config.operation')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
              <p className="text-sm">{t('quality.cp.config.frequency')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
              <p className="text-sm">{t('quality.cp.config.team')}</p>
            </div>
          </div>

          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <p className="text-xs text-slate-400 font-mono">{t('quality.path')}</p>
          </div>
        </div>

        {/* 8. Quality Worksheets */}
        <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl p-6 border border-emerald-100 dark:border-emerald-800">
          <h3 className="font-bold text-emerald-900 dark:text-emerald-300 mb-4 flex items-center gap-2">
            <span className="text-xl">📄</span>
            {t('quality.worksheets.title')}
          </h3>
          <p className="text-emerald-800 dark:text-emerald-200 text-sm">{t('quality.worksheets.desc')}</p>
        </div>

      </div>
    </section>
  );
}
