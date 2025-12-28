"use client";

import { AlertTriangle, Wrench } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function QualityDecisionExamples() {
  const { t } = useLanguage();

  return (
    <div className="grid md:grid-cols-2 gap-6">
      
      {/* Case 1: Fail & Rework */}
      <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl border border-red-200 dark:border-red-800">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-100 dark:bg-red-800 rounded-lg text-red-600 dark:text-red-200">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-red-900 dark:text-red-300 text-lg mb-2">
              {t('quality.examples.case1.title')}
            </h4>
            <p className="text-red-800 dark:text-red-200 text-sm leading-relaxed">
              {t('quality.examples.case1.desc')}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-red-200 dark:bg-red-800/50 rounded text-xs font-bold text-red-800 dark:text-red-200">
              Action: Create Rework MO
            </div>
          </div>
        </div>
      </div>

      {/* Case 2: Adjustment */}
      <div className="bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border border-amber-200 dark:border-amber-800">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-100 dark:bg-amber-800 rounded-lg text-amber-600 dark:text-amber-200">
            <Wrench className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-amber-900 dark:text-amber-300 text-lg mb-2">
              {t('quality.examples.case2.title')}
            </h4>
            <p className="text-amber-800 dark:text-amber-200 text-sm leading-relaxed">
              {t('quality.examples.case2.desc')}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-amber-200 dark:bg-amber-800/50 rounded text-xs font-bold text-amber-800 dark:text-amber-200">
              Action: Update BOM & Add Component
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
