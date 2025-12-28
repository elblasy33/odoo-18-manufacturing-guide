"use client";

import { motion } from "framer-motion";
import { Hammer, ClipboardList, Timer, AlertCircle, TabletSmartphone, ArrowDown } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function PasteProductionChapter() {
  const { t } = useLanguage();

  return (
    <section>
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3 border-b pb-4 border-slate-200 dark:border-slate-700">
        <Hammer className="w-8 h-8 text-industrial-600 dark:text-industrial-400" />
        {t('paste.title')}
      </h2>

      <div className="space-y-12">

        {/* Scenario Intro */}
        <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-slate-300">
          <p>
            {t('paste.intro')}
          </p>
        </div>

        {/* Note: Example Clarification */}
        <div className="bg-blue-900/30 border border-blue-500/40 rounded-xl p-5 flex items-start gap-4">
          <div className="p-2 bg-blue-500/20 rounded-lg shrink-0">
            <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="font-bold text-blue-300 mb-1">{t('paste.note.title')}</h4>
            <p className="text-sm text-blue-200/80">{t('paste.note.desc')}</p>
          </div>
        </div>

        {/* The Workflow Visualized */}
        <div className="bg-slate-900 dark:bg-slate-950 text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-industrial-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

          <h3 className="text-2xl font-bold mb-8 relative z-10">Workflow</h3>

          <div className="space-y-8 relative z-10">
            {/* Step 1: MO Creation */}
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-industrial-500 flex items-center justify-center font-bold text-lg">1</div>
                <div className="h-full w-0.5 bg-slate-700 my-2"></div>
              </div>
              <div>
                <h4 className="text-xl font-bold text-industrial-300">{t('paste.step1.title')}</h4>
                <p className="text-slate-400 mt-2">
                  {t('paste.step1.desc')}
                  <br />
                  <span className="text-xs font-mono bg-slate-800 px-2 py-1 rounded mt-1 inline-block">State: Confirmed</span>
                </p>
              </div>
            </div>

            {/* Step 2: Shop Floor Execution */}
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center font-bold text-lg text-slate-900">2</div>
                <div className="h-full w-0.5 bg-slate-700 my-2"></div>
              </div>
              <div>
                <h4 className="text-xl font-bold text-amber-400 flex items-center gap-2">
                  {t('paste.step2.title')}
                  <TabletSmartphone className="w-5 h-5" />
                </h4>
                <p className="text-slate-400 mt-2">
                  {t('paste.step2.desc')}
                </p>

                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="bg-slate-800 p-4 rounded border border-slate-700">
                    <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                      <Timer className="w-4 h-4 text-amber-500" />
                      Timer
                    </h5>
                    <p className="text-xs text-slate-400">
                      Calculates direct labor + machine depreciation.
                    </p>
                  </div>

                  <div className="bg-slate-800 p-4 rounded border border-slate-700">
                    <h5 className="font-bold text-white mb-2 flex items-center gap-2">
                      <ClipboardList className="w-4 h-4 text-blue-500" />
                      Register Components
                    </h5>
                    <p className="text-xs text-slate-400">
                      Scan barcode for traceability.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Completion */}
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-lg">3</div>
              </div>
              <div>
                <h4 className="text-xl font-bold text-emerald-400">{t('paste.step3.title')}</h4>
                <p className="text-slate-400 mt-2">
                  {t('paste.step3.desc')}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Warning Block */}
        <div className="bg-amber-50 dark:bg-amber-900/20 border-r-4 border-amber-500 p-6 rounded-lg shadow-sm flex items-start gap-4">
          <AlertCircle className="w-8 h-8 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-amber-900 dark:text-amber-300 text-lg mb-2">{t('paste.warning.title')}</h4>
            <p className="text-amber-800 dark:text-amber-200 leading-relaxed">
              {t('paste.warning.desc')}
            </p>
          </div>
        </div>

        {/* Shop Floor App Deep Dive */}
        <div className="bg-gradient-to-br from-industrial-600 to-industrial-700 text-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            <h3 className="text-2xl font-bold mb-4">{t('shopfloor.title')}</h3>
            <p className="text-industrial-100 mb-8">{t('shopfloor.desc')}</p>

            {/* Three Views */}
            <div className="mb-8">
              <h4 className="font-bold text-industrial-200 mb-4">{t('shopfloor.views.title')}</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                  <div className="text-2xl mb-2">📋</div>
                  <p className="text-sm">{t('shopfloor.views.all')}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                  <div className="text-2xl mb-2">🏭</div>
                  <p className="text-sm">{t('shopfloor.views.workcenter')}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                  <div className="text-2xl mb-2">👤</div>
                  <p className="text-sm">{t('shopfloor.views.my')}</p>
                </div>
              </div>
            </div>

            {/* Operator Panel */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <TabletSmartphone className="w-5 h-5" />
                  {t('shopfloor.operator.title')}
                </h4>
                <p className="text-industrial-100 text-sm">{t('shopfloor.operator.desc')}</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <Timer className="w-5 h-5" />
                  {t('shopfloor.timer')}
                </h4>
                <p className="text-industrial-100 text-sm">{t('shopfloor.timer.desc')}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6">
              <h4 className="font-bold text-industrial-200 mb-3">{t('shopfloor.actions.title')}</h4>
              <div className="flex flex-wrap gap-3">
                <span className="bg-emerald-500 px-4 py-2 rounded-lg text-sm font-bold">▶ {t('shopfloor.actions.start')}</span>
                <span className="bg-amber-500 text-slate-900 px-4 py-2 rounded-lg text-sm font-bold">⏸ {t('shopfloor.actions.pause')}</span>
                <span className="bg-blue-500 px-4 py-2 rounded-lg text-sm font-bold">✓ {t('shopfloor.actions.complete')}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
