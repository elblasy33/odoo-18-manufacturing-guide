"use client";

import { motion } from "framer-motion";
import { CalendarClock, Zap, GitMerge, LayoutDashboard, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import clsx from "clsx";

export default function PlanningChapter() {
  const { t, language, dir } = useLanguage();
  const isRtl = dir === 'rtl';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section>
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3 border-b pb-4 border-slate-200 dark:border-slate-700">
        <LayoutDashboard className="w-8 h-8 text-industrial-600 dark:text-industrial-400" />
        {t('nav.planning')}
      </h2>

      <div className="space-y-12">

        {/* MPS Section */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
              <CalendarClock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {t('planning.mps')}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                {language === 'ar'
                  ? "التنبؤ والجدولة طويلة الأمد (Make to Stock)"
                  : "Long-term forecasting and scheduling (Make to Stock)"}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="prose prose-slate dark:prose-invert text-sm">
              <p>
                {language === 'ar'
                  ? "يستخدم MPS (Master Production Schedule) للتخطيط للمنتجات التي عليها طلب مستمر (مثل الدهان الأبيض). بدلاً من انتظار طلبات البيع، نقوم بجدولة الإنتاج بناءً على التوقعات (Forecast) للحفاظ على مخزون آمن."
                  : "MPS (Master Production Schedule) is used for high-demand products (e.g., White Paint). Instead of waiting for sales orders, production is scheduled based on forecasts to maintain safety stock."}
              </p>
              <ul className="list-disc list-inside mt-4 space-y-2 text-slate-600 dark:text-slate-300">
                <li>{language === 'ar' ? "تحديد الكميات الشهرية/الأسبوعية." : "Define Monthly/Weekly quantities."}</li>
                <li>{language === 'ar' ? "توليد أوامر تصنيع (MO) تلقائية." : "Auto-generate Manufacturing Orders (MO)."}</li>
                <li>{language === 'ar' ? "توليد طلبات شراء (PO) للمواد الخام." : "Auto-generate Purchase Orders (PO) for raw materials."}</li>
              </ul>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-700 font-mono text-xs overflow-x-auto">
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2 mb-2 font-bold text-slate-700 dark:text-slate-300">
                <span>Product</span>
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
              </div>
              <div className="flex justify-between py-2 text-slate-600 dark:text-slate-400">
                <span>White Paint</span>
                <span className="text-green-600 dark:text-green-400">5000</span>
                <span>6000</span>
                <span>7500</span>
              </div>
              <div className="flex justify-between py-2 text-slate-600 dark:text-slate-400 border-t border-dashed border-slate-200 dark:border-slate-700">
                <span>Forecasted Stock</span>
                <span className="text-red-500">-200</span>
                <span className="text-green-600 dark:text-green-400">+100</span>
                <span>+500</span>
              </div>
              <div className="mt-4 text-center">
                <button className="bg-industrial-600 hover:bg-industrial-700 text-white px-3 py-1 rounded text-xs transition-colors">
                  Replenish
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* MTO vs Routing */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* MTO Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded text-amber-600 dark:text-amber-400">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">MTO (Make to Order)</h3>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 leading-relaxed">
              {language === 'ar'
                ? "يستخدم للمنتجات الخاصة أو الألوان المخصصة. لا يتم الإنتاج إلا عند تأكيد أمر بيع (Sales Order). النظام يربط الـ SO بالـ MO مباشرة."
                : "Used for custom products or special colors. Production starts only upon Sales Order confirmation. The system links SO directly to MO."}
            </p>
            <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded text-xs text-amber-800 dark:text-amber-300">
              SO #123 <ArrowIcon className="inline w-3 h-3 mx-1" /> MO #001
            </div>
          </div>

          {/* Routing Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded text-emerald-600 dark:text-emerald-400">
                <GitMerge className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">Routing (Work Centers)</h3>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 leading-relaxed">
              {language === 'ar'
                ? "تحديد مسار المنتج عبر مراكز العمل. في Odoo 18، يتم تعريف ذلك داخل الـ BOM في تبويب Operations."
                : "Defining the product path through Work Centers. In Odoo 18, this is defined within the BOM under the Operations tab."}
            </p>
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 p-3 rounded">
              <span>Mixer</span>
              <ArrowIcon className="w-3 h-3" />
              <span>Grinder</span>
              <ArrowIcon className="w-3 h-3" />
              <span>Filling</span>
            </div>
          </div>

        </div>

        {/* New Enhanced Sections */}

        {/* MPS Dynamic Periodicity */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-800">
          <h3 className="font-bold text-blue-900 dark:text-blue-300 mb-4 flex items-center gap-2">
            <CalendarClock className="w-5 h-5" />
            {t('planning.mps.dynamic')}
          </h3>
          <p className="text-blue-800 dark:text-blue-200 text-sm mb-4 leading-relaxed">
            {t('planning.mps.dynamic.desc')}
          </p>

          <div className="space-y-3">
            <h4 className="font-bold text-blue-800 dark:text-blue-300 text-sm">{t('planning.mps.replenish.title')}</h4>
            <div className="grid md:grid-cols-3 gap-3">
              <div className="bg-white dark:bg-slate-800 p-3 rounded-lg text-center">
                <span className="text-sm text-blue-700 dark:text-blue-300">{t('planning.mps.replenish.auto')}</span>
              </div>
              <div className="bg-white dark:bg-slate-800 p-3 rounded-lg text-center">
                <span className="text-sm text-blue-700 dark:text-blue-300">{t('planning.mps.replenish.manual')}</span>
              </div>
              <div className="bg-white dark:bg-slate-800 p-3 rounded-lg text-center">
                <span className="text-sm text-blue-700 dark:text-blue-300">{t('planning.mps.replenish.monitor')}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 bg-blue-100 dark:bg-blue-800/30 p-3 rounded-lg">
            <p className="text-xs text-blue-700 dark:text-blue-300 font-mono">{t('planning.mps.path')}</p>
          </div>

          <div className="mt-4 flex items-start gap-2 text-xs text-blue-600 dark:text-blue-400">
            <span className="font-bold">💡</span>
            <span>{t('planning.mps.tip')}</span>
          </div>
        </div>

        {/* MTO/MTS Hybrid */}
        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-6 border border-amber-100 dark:border-amber-800">
          <h3 className="font-bold text-amber-900 dark:text-amber-300 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            {t('planning.mto.hybrid')}
          </h3>
          <p className="text-amber-800 dark:text-amber-200 text-sm mb-4 leading-relaxed">
            {t('planning.mto.hybrid.desc')}
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-amber-100 dark:border-slate-700">
              <p className="text-sm text-slate-600 dark:text-slate-300">{t('planning.mto.config')}</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-amber-100 dark:border-slate-700">
              <p className="text-sm text-slate-600 dark:text-slate-300">{t('planning.mto.link')}</p>
            </div>
          </div>
        </div>

        {/* Work Order Dependencies */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-8 shadow-xl">
          <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
            <GitMerge className="w-6 h-6 text-industrial-400" />
            {t('planning.wo_deps.title')}
          </h3>
          <p className="text-slate-300 mb-6 leading-relaxed">
            {t('planning.wo_deps.desc')}
          </p>

          {/* Visual Flow */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <div className="bg-slate-700 px-4 py-2 rounded-lg text-sm">
              {language === 'ar' ? 'الطحن' : 'Grinding'}
            </div>
            <ArrowIcon className="w-4 h-4 text-industrial-400" />
            <div className="bg-slate-700 px-4 py-2 rounded-lg text-sm">
              {language === 'ar' ? 'الفحص' : 'Inspection'}
            </div>
            <ArrowIcon className="w-4 h-4 text-industrial-400" />
            <div className="bg-slate-700 px-4 py-2 rounded-lg text-sm">
              {language === 'ar' ? 'الخلط' : 'Mixing'}
            </div>
            <ArrowIcon className="w-4 h-4 text-industrial-400" />
            <div className="bg-slate-700 px-4 py-2 rounded-lg text-sm">
              {language === 'ar' ? 'التعبئة' : 'Packing'}
            </div>
          </div>

          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <p className="text-xs text-slate-400 font-mono">{t('planning.wo_deps.config')}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
