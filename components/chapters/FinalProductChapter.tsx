"use client";

import { motion } from "framer-motion";
import { PaintBucket, CheckSquare, Truck, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function FinalProductChapter() {
  const { t } = useLanguage();

  return (
    <section>
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3 border-b pb-4 border-slate-200 dark:border-slate-700">
        <PaintBucket className="w-8 h-8 text-industrial-600 dark:text-industrial-400" />
        {t('final.title')}
      </h2>

      <div className="space-y-12">
        <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300">
          <p>
            {t('final.intro')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: The Process */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">{t('final.process.title')}</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300">1</div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t('final.process.step1')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Add solvents & binders.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300">2</div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t('final.process.step2')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Micro-dosing of colorants.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300">3</div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t('final.process.step3')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Bulk to Units (Gallons).</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quality Control */}
          <div className="bg-industrial-50 dark:bg-industrial-900/20 p-8 rounded-2xl border border-industrial-100 dark:border-industrial-800">
            <h3 className="text-xl font-bold text-industrial-900 dark:text-industrial-300 mb-6 flex items-center gap-2">
              <CheckSquare className="w-6 h-6" />
              {t('final.qc.title')}
            </h3>
            
            <p className="text-industrial-800 dark:text-industrial-200 mb-6 text-sm leading-relaxed">
              {t('final.qc.desc')}
            </p>

            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-industrial-100 dark:border-slate-700 mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-slate-800 dark:text-white">Test: Viscosity</span>
                <span className="text-xs bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-2 py-1 rounded">Fail Scenario</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                System blocks WO completion if reading is out of range (Min/Max).
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-industrial-100 dark:border-slate-700">
              <div className="flex justify-between items-center mb-2">
                 <span className="font-bold text-slate-800 dark:text-white">Test: Color Match</span>
                 <span className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 px-2 py-1 rounded">Pass Scenario</span>
              </div>
               <p className="text-xs text-slate-600 dark:text-slate-400">
                Attach &quot;Drawdown&quot; photo via tablet camera.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
