"use client";

import { motion } from "framer-motion";
import { QrCode, Search, FileCheck, ArrowLeft, ArrowRight, BarChart4, Network } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useTheme } from "next-themes";
import clsx from "clsx";

export default function TraceabilityChapter() {
  const { t, language, dir } = useLanguage();
  const { theme } = useTheme();

  const isRtl = dir === 'rtl';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section>
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3 border-b pb-4 border-slate-200 dark:border-slate-700">
        <Network className="w-8 h-8 text-industrial-600 dark:text-industrial-400" />
        {t('nav.traceability')}
      </h2>

      <div className="space-y-12">
        {/* Intro */}
        <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
          <p>
            {language === 'ar'
              ? "في صناعة الدهانات، التتبع (Traceability) ليس رفاهية بل ضرورة قانونية وتشغيلية. يجب أن تكون قادرًا على الإجابة عن سؤال: 'أي دفعة من المذيب استُخدمت في هذا الجالون المعيب؟' في ثوانٍ."
              : "In the paint industry, Traceability is not a luxury but a legal and operational necessity. You must be able to answer: 'Which solvent batch was used in this defective gallon?' in seconds."}
          </p>
        </div>

        {/* Visual Flow */}
        <div className="bg-slate-100 dark:bg-slate-800/50 p-8 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">

            {/* Step 1: Raw Material */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-600 w-full md:w-64 relative"
            >
              <div className="absolute -top-3 -right-3 bg-blue-500 text-white p-2 rounded-lg shadow-sm">
                <QrCode className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                {language === 'ar' ? "استلام خامات" : "Raw Material Receipt"}
              </h4>
              <div className="bg-blue-50 dark:bg-blue-900/30 p-2 rounded text-xs font-mono text-blue-700 dark:text-blue-300 mb-2">
                Lot: RM-SOLV-001
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'ar' ? "يتم مسح الباركود عند الاستلام من المورد." : "Barcode scanned upon vendor receipt."}
              </p>
            </motion.div>

            <ArrowIcon className="w-6 h-6 text-slate-400 hidden md:block" />

            {/* Step 2: MO Consumption */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-600 w-full md:w-64 relative"
            >
              <div className="absolute -top-3 -right-3 bg-amber-500 text-white p-2 rounded-lg shadow-sm">
                <FileCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                {language === 'ar' ? "استهلاك في MO" : "Consumed in MO"}
              </h4>
              <div className="bg-amber-50 dark:bg-amber-900/30 p-2 rounded text-xs font-mono text-amber-700 dark:text-amber-300 mb-2">
                MO/2024/055
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'ar' ? "ربط الخامات بأمر التصنيع." : "Linking raw materials to manufacturing order."}
              </p>
            </motion.div>

            <ArrowIcon className="w-6 h-6 text-slate-400 hidden md:block" />

            {/* Step 3: Final Product Lot */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-600 w-full md:w-64 relative"
            >
              <div className="absolute -top-3 -right-3 bg-emerald-500 text-white p-2 rounded-lg shadow-sm">
                <Search className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-2">
                {language === 'ar' ? "إنتاج نهائي" : "Final Production"}
              </h4>
              <div className="bg-emerald-50 dark:bg-emerald-900/30 p-2 rounded text-xs font-mono text-emerald-700 dark:text-emerald-300 mb-2">
                Lot: FN-PAINT-999
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'ar' ? "رقم تشغيلة جديد للمنتج النهائي." : "New batch number for finished good."}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Odoo Report Feature */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
            <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <BarChart4 className="w-6 h-6 text-industrial-500" />
              {language === 'ar' ? "تقرير التتبع (Upstream/Downstream)" : "Upstream/Downstream Traceability"}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
              {language === 'ar'
                ? "يوفر Odoo 18 تقريرًا شجريًا تفاعليًا. يمكنك البدء من رقم تشغيلة المنتج النهائي والرجوع للخلف (Upstream) لمعرفة كل المكونات، أو العكس (Downstream) لمعرفة أين ذهبت خامة معينة."
                : "Odoo 18 provides an interactive tree report. You can start from the finished product lot and go backwards (Upstream) to see all components, or vice versa (Downstream) to see where a specific raw material went."}
            </p>
            <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-600 dark:text-slate-400">
              Inventory &gt; Lots/Serial Numbers &gt; Traceability
            </div>
          </div>

          <div className="bg-amber-50 dark:bg-amber-900/20 p-6 rounded-2xl border border-amber-200 dark:border-amber-800/50">
            <h3 className="font-bold text-xl text-amber-800 dark:text-amber-400 mb-4">
              {language === 'ar' ? "سيناريو سحب المنتج (Recall)" : "Product Recall Scenario"}
            </h3>
            <ul className="space-y-3 text-sm text-amber-900 dark:text-amber-300">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                {language === 'ar' ? "اكتشاف عيب في 'مذيب X'." : "Defect found in 'Solvent X'."}
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                {language === 'ar' ? "البحث عن اللوت في تقرير Downstream." : "Search Lot in Downstream report."}
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                {language === 'ar' ? "تحديد جميع العملاء الذين استلموا دهانات تحتوي على هذا المذيب." : "Identify all customers who received paints containing this solvent."}
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                {language === 'ar' ? "إرسال إشعارات سحب فورية." : "Send immediate recall notifications."}
              </li>
            </ul>
          </div>
        </div>

        {/* Lot vs Serial */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">{t('trace.lot_vs_serial.title')}</h3>
          </div>
          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800">
                <div className="flex items-center gap-3 mb-3">
                  <QrCode className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  <h4 className="font-bold text-blue-900 dark:text-blue-300">{t('trace.lot_vs_serial.lot')}</h4>
                </div>
                <p className="text-sm text-blue-800 dark:text-blue-200">{t('trace.lot_vs_serial.lot.desc')}</p>
              </div>

              <div className="bg-emerald-50 dark:bg-emerald-900/20 p-6 rounded-xl border border-emerald-100 dark:border-emerald-800">
                <div className="flex items-center gap-3 mb-3">
                  <FileCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  <h4 className="font-bold text-emerald-900 dark:text-emerald-300">{t('trace.lot_vs_serial.serial')}</h4>
                </div>
                <p className="text-sm text-emerald-800 dark:text-emerald-200">{t('trace.lot_vs_serial.serial.desc')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Odoo 18 New Features */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Valuation by Lot */}
          <div className="bg-gradient-to-br from-industrial-600 to-industrial-700 text-white p-6 rounded-2xl shadow-xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-white/20 px-2 py-1 rounded text-xs font-bold">NEW</span>
              <h4 className="font-bold">{t('trace.valuation_by_lot.title')}</h4>
            </div>
            <p className="text-industrial-100 text-sm">{t('trace.valuation_by_lot.desc')}</p>
          </div>

          {/* Intercompany */}
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white p-6 rounded-2xl shadow-xl">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Network className="w-5 h-5" />
              {t('trace.intercompany.title')}
            </h4>
            <p className="text-purple-100 text-sm">{t('trace.intercompany.desc')}</p>
          </div>
        </div>

        {/* Barcode Scanning */}
        <div className="bg-slate-100 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-slate-900 dark:bg-white rounded-lg">
              <QrCode className="w-6 h-6 text-white dark:text-slate-900" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 dark:text-white">{t('trace.barcode.title')}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">{t('trace.barcode.desc')}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{t('trace.path')}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
