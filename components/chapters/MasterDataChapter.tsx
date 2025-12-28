"use client";

import { motion } from "framer-motion";
import { Database, Scale, Thermometer, Box, FileSpreadsheet, Layers, Settings, AlertTriangle, DollarSign, Gauge, Clock, GitBranch } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function MasterDataChapter() {
  const { t } = useLanguage();

  return (
    <section>
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3 border-b pb-4 border-slate-200 dark:border-slate-700">
        <Database className="w-8 h-8 text-industrial-600 dark:text-industrial-400" />
        {t('master.title')}
      </h2>

      <div className="space-y-12">
        {/* 1. Products Configuration */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Box className="w-5 h-5 text-industrial-500" />
              {t('master.products.title')}
            </h3>
          </div>
          <div className="p-8 space-y-6">
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {t('master.products.desc')}
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                <h4 className="font-bold text-blue-900 dark:text-blue-300 mb-2">{t('master.raw')}</h4>
                <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1 list-disc list-inside">
                  <li>Pigments</li>
                  <li>Solvents</li>
                  <li>Resins</li>
                  <li><strong>Odoo:</strong> Storable Product, Buy</li>
                </ul>
              </div>

              <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-100 dark:border-amber-800">
                <h4 className="font-bold text-amber-900 dark:text-amber-300 mb-2">{t('master.semi')}</h4>
                <ul className="text-sm text-amber-800 dark:text-amber-200 space-y-1 list-disc list-inside">
                  <li>Concentrated Base</li>
                  <li>Stored in Tanks</li>
                  <li><strong>Odoo:</strong> Storable, Manufacture, MTO/MTS</li>
                </ul>
              </div>

              <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                <h4 className="font-bold text-emerald-900 dark:text-emerald-300 mb-2">{t('master.final')}</h4>
                <ul className="text-sm text-emerald-800 dark:text-emerald-200 space-y-1 list-disc list-inside">
                  <li>Packaged Gallons</li>
                  <li>Ready for Sale</li>
                  <li><strong>Odoo:</strong> Storable, Manufacture</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Units of Measure */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Scale className="w-5 h-5 text-industrial-500" />
              {t('master.uom.title')}
            </h3>
          </div>
          <div className="p-8">
            <p className="text-slate-700 dark:text-slate-300 mb-4">
              {t('master.uom.desc')}
            </p>
            <div className="flex items-center gap-4 bg-industrial-50 dark:bg-industrial-900/20 p-4 rounded-lg border border-industrial-100 dark:border-industrial-800">
              <AlertTriangle className="w-6 h-6 text-industrial-600 dark:text-industrial-400 shrink-0" />
              <p className="text-sm text-industrial-800 dark:text-industrial-200">
                {t('master.uom.tip')}
              </p>
            </div>
          </div>
        </div>

        {/* 3. BOM & Routing */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-industrial-500" />
              {t('master.bom.title')}
            </h3>
          </div>
          <div className="p-8">
            <p className="text-slate-700 dark:text-slate-300 mb-6">
              {t('master.bom.desc')}
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 border dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                  <Settings className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Routing (Operations)</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Link each operation to a specific <strong>Work Center</strong>.
                    <br />
                    Ex: &quot;Grinding&quot; &rarr; &quot;Mill 1&quot; (Cost: 500/hr).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 border dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                  <Thermometer className="w-6 h-6 text-slate-600 dark:text-slate-300" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Quality Control Points</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Add mandatory checks (Steps).
                    <br />
                    Ex: &quot;Viscosity Check&quot; before finishing &quot;Mixing&quot;.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. BOM Types */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-industrial-500" />
              {t('master.bom_types.title')}
            </h3>
          </div>
          <div className="p-8">
            <p className="text-slate-700 dark:text-slate-300 mb-6">
              {t('master.bom_types.desc')}
            </p>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                <h4 className="font-bold text-blue-900 dark:text-blue-300 mb-2">{t('master.bom_types.manufacture')}</h4>
                <p className="text-sm text-blue-800 dark:text-blue-200">{t('master.bom_types.manufacture.desc')}</p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-100 dark:border-purple-800">
                <h4 className="font-bold text-purple-900 dark:text-purple-300 mb-2">{t('master.bom_types.kit')}</h4>
                <p className="text-sm text-purple-800 dark:text-purple-200">{t('master.bom_types.kit.desc')}</p>
              </div>
              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-100 dark:border-orange-800">
                <h4 className="font-bold text-orange-900 dark:text-orange-300 mb-2">{t('master.bom_types.subcontracting')}</h4>
                <p className="text-sm text-orange-800 dark:text-orange-200">{t('master.bom_types.subcontracting.desc')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Work Centers */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Settings className="w-5 h-5 text-industrial-500" />
              {t('master.wc.title')}
            </h3>
          </div>
          <div className="p-8">
            <p className="text-slate-300 mb-6">
              {t('master.wc.desc')}
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-4 p-4 border dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-800/30 rounded-lg">
                  <DollarSign className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t('master.wc.cost')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{t('master.wc.cost.desc')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 border dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="p-2 bg-blue-100 dark:bg-blue-800/30 rounded-lg">
                  <Gauge className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t('master.wc.capacity')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{t('master.wc.capacity.desc')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 border dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="p-2 bg-amber-100 dark:bg-amber-800/30 rounded-lg">
                  <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t('master.wc.setup')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{t('master.wc.setup.desc')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 border dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="p-2 bg-purple-100 dark:bg-purple-800/30 rounded-lg">
                  <GitBranch className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t('master.wc.alternative')}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{t('master.wc.alternative.desc')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6. Multi-level BOMs */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Layers className="w-6 h-6 text-industrial-400" />
              {t('master.multilevel.title')}
            </h3>
            <p className="text-slate-300 mb-8">
              {t('master.multilevel.desc')}
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              {/* Level 1 */}
              <div className="bg-amber-500/20 border border-amber-500/30 rounded-xl p-6 text-center max-w-xs">
                <div className="text-amber-400 text-sm font-bold mb-2">{t('master.multilevel.level1')}</div>
                <p className="text-slate-300 text-sm">{t('master.multilevel.level1.desc')}</p>
              </div>

              {/* Arrow */}
              <div className="text-slate-500 text-2xl hidden md:block">→</div>
              <div className="text-slate-500 text-2xl md:hidden">↓</div>

              {/* Level 2 */}
              <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-xl p-6 text-center max-w-xs">
                <div className="text-emerald-400 text-sm font-bold mb-2">{t('master.multilevel.level2')}</div>
                <p className="text-slate-300 text-sm">{t('master.multilevel.level2.desc')}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
