"use client";

import { motion } from "framer-motion";
import { DollarSign, PieChart, TrendingUp } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function CostingChapter() {
  const { t } = useLanguage();

  return (
    <section>
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3 border-b pb-4 border-slate-200 dark:border-slate-700">
        <DollarSign className="w-8 h-8 text-industrial-600 dark:text-industrial-400" />
        {t('costing.title')}
      </h2>

      <div className="space-y-12">
        <div className="bg-slate-900 text-white rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-white">{t('costing.equation.title')}</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xl border border-blue-500/30">1</div>
                  <div>
                    <h4 className="font-bold text-lg">{t('costing.material')}</h4>
                    <p className="text-slate-400 text-sm mt-1">{t('costing.material.desc')}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-xl border border-amber-500/30">2</div>
                  <div>
                    <h4 className="font-bold text-lg">{t('costing.operations')}</h4>
                    <p className="text-slate-400 text-sm mt-1">
                      {t('costing.operations.desc')}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xl border border-emerald-500/30">3</div>
                  <div>
                    <h4 className="font-bold text-lg">{t('costing.overhead')}</h4>
                    <p className="text-slate-400 text-sm mt-1">{t('costing.overhead.desc')}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
              <h4 className="font-bold text-center mb-6 text-slate-300">{t('costing.variance')}</h4>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                  <span className="text-slate-400">{t('costing.target')}</span>
                  <span className="font-mono text-white">100.00 EGP</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2">
                  <span className="text-slate-400">{t('costing.real')}</span>
                  <span className="font-mono text-red-400">115.50 EGP</span>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-slate-500">{t('costing.reason')}</span>
                    <span className="text-xs text-red-400 font-bold">+15.50 EGP</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {t('costing.reason.desc')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm text-center hover:shadow-md transition-shadow">
            <PieChart className="w-10 h-10 text-industrial-600 dark:text-industrial-400 mx-auto mb-4" />
            <h4 className="font-bold text-slate-800 dark:text-white mb-2">{t('costing.dist.title')}</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">{t('costing.dist.desc')}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm text-center hover:shadow-md transition-shadow">
            <TrendingUp className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto mb-4" />
            <h4 className="font-bold text-slate-800 dark:text-white mb-2">{t('costing.margin.title')}</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">{t('costing.margin.desc')}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm text-center hover:shadow-md transition-shadow">
            <DollarSign className="w-10 h-10 text-amber-600 dark:text-amber-400 mx-auto mb-4" />
            <h4 className="font-bold text-slate-800 dark:text-white mb-2">{t('costing.val.title')}</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">{t('costing.val.desc')}</p>
          </div>
        </div>

        {/* Costing Methods Comparison */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">{t('costing.methods.title')}</h3>
          </div>
          <div className="p-8">
            <div className="grid md:grid-cols-3 gap-6">
              {/* FIFO */}
              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800">
                <h4 className="font-bold text-blue-900 dark:text-blue-300 mb-3">{t('costing.methods.fifo')}</h4>
                <p className="text-sm text-blue-800 dark:text-blue-200">{t('costing.methods.fifo.desc')}</p>
              </div>

              {/* AVCO */}
              <div className="bg-emerald-50 dark:bg-emerald-900/20 p-6 rounded-xl border border-emerald-100 dark:border-emerald-800">
                <h4 className="font-bold text-emerald-900 dark:text-emerald-300 mb-3">{t('costing.methods.avco')}</h4>
                <p className="text-sm text-emerald-800 dark:text-emerald-200">{t('costing.methods.avco.desc')}</p>
              </div>

              {/* Standard */}
              <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-xl border border-purple-100 dark:border-purple-800">
                <h4 className="font-bold text-purple-900 dark:text-purple-300 mb-3">{t('costing.methods.standard')}</h4>
                <p className="text-sm text-purple-800 dark:text-purple-200">{t('costing.methods.standard.desc')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Manufacturing Costs in Odoo 18 */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-8 shadow-xl">
          <h3 className="text-xl font-bold mb-6">{t('costing.mfg.title')}</h3>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 text-center">
              <div className="text-3xl mb-2">📦</div>
              <p className="text-sm">{t('costing.mfg.components')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 text-center">
              <div className="text-3xl mb-2">⚙️</div>
              <p className="text-sm">{t('costing.mfg.operations')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 text-center">
              <div className="text-3xl mb-2">👷</div>
              <p className="text-sm">{t('costing.mfg.labor')}</p>
            </div>
          </div>

          {/* Expense Account */}
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <h4 className="font-bold text-amber-400 mb-2">{t('costing.expense_account')}</h4>
            <p className="text-slate-300 text-sm">{t('costing.expense_account.desc')}</p>
          </div>

          {/* Analysis */}
          <div className="mt-6 bg-emerald-500/20 border border-emerald-500/30 p-4 rounded-lg">
            <h4 className="font-bold text-emerald-400 mb-2">{t('costing.analysis.title')}</h4>
            <p className="text-slate-300 text-sm">{t('costing.analysis.desc')}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
