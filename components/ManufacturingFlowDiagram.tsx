"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Info, Settings, Box, Droplets, CheckCircle, Package } from "lucide-react";
import clsx from "clsx";

export default function ManufacturingFlowDiagram() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      title: "مواد خام",
      subtitle: "مخزون",
      icon: <Box className="w-6 h-6" />,
      type: "stock",
      details: "صبغات، راتنجات، مذيبات (Bill of Materials)",
      odooRef: "Inventory > Products"
    },
    {
      id: 2,
      title: "MO: معجون",
      subtitle: "أمر تصنيع",
      icon: <Settings className="w-6 h-6" />,
      type: "mo",
      details: "يجمع الخامات ويصدر أوامر تشغيل للخلط",
      odooRef: "Manufacturing > Operations > MO"
    },
    {
      id: 3,
      title: "WO: خلط/طحن",
      subtitle: "تنفيذ فعلي",
      icon: <Droplets className="w-6 h-6" />,
      type: "wo",
      details: "عمليات (Operations) في الـ Shop Floor",
      odooRef: "Shop Floor App"
    },
    {
      id: 4,
      title: "شبه منتج",
      subtitle: "معجون جاهز",
      icon: <Box className="w-6 h-6" />,
      type: "stock",
      details: "منتج وسيط (Semi-Finished) برقم تشغيلة (Lot)",
      odooRef: "Inventory > Lots/Serial Numbers"
    },
    {
      id: 5,
      title: "MO: دهان نهائي",
      subtitle: "أمر تصنيع",
      icon: <Settings className="w-6 h-6" />,
      type: "mo",
      details: "يسحب المعجون + إضافات نهائية",
      odooRef: "Manufacturing > Operations > MO"
    },
    {
      id: 6,
      title: "WO: تعبئة",
      subtitle: "تنفيذ فعلي",
      icon: <Package className="w-6 h-6" />,
      type: "wo",
      details: "تعبئة في جالونات وفحص جودة نهائي",
      odooRef: "Shop Floor App > Quality Checks"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">تدفق الإنتاج المتكامل</h2>
          <p className="text-slate-600">تتبع رحلة المنتج من الخامة إلى العميل عبر مراحل MO و WO</p>
        </div>

        <div className="relative max-w-6xl mx-auto overflow-x-auto pb-12">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0 hidden md:block"></div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative z-10 min-w-[800px]">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative group"
                onMouseEnter={() => setActiveStep(step.id)}
                onMouseLeave={() => setActiveStep(null)}
              >
                {/* Step Node */}
                <div className={clsx(
                  "w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 cursor-pointer border-2 relative z-20",
                  activeStep === step.id ? "scale-110 shadow-xl" : "bg-white",
                  step.type === 'stock' && "bg-slate-50 border-slate-200 text-slate-600",
                  step.type === 'mo' && "bg-industrial-50 border-industrial-200 text-industrial-600",
                  step.type === 'wo' && "bg-amber-50 border-amber-200 text-amber-600"
                )}>
                  {step.icon}
                  
                  {/* Status Indicator */}
                  <div className="absolute -top-2 -right-2">
                    <CheckCircle className="w-5 h-5 text-emerald-500 bg-white rounded-full" />
                  </div>
                </div>

                {/* Label */}
                <div className="mt-4 text-center">
                  <h4 className="font-bold text-slate-800 text-sm">{step.title}</h4>
                  <p className="text-xs text-slate-500">{step.subtitle}</p>
                </div>

                {/* Connector Arrow (Mobile only) */}
                {index < steps.length - 1 && (
                  <div className="md:hidden h-8 w-0.5 bg-slate-300 mx-auto my-2"></div>
                )}

                {/* Tooltip */}
                {activeStep === step.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 bg-slate-800 text-white p-4 rounded-xl shadow-2xl z-50 pointer-events-none"
                  >
                    <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-800 rotate-45"></div>
                    <h5 className="font-bold text-amber-400 mb-1 flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      {step.title}
                    </h5>
                    <p className="text-sm text-slate-300 mb-2">{step.details}</p>
                    <div className="text-xs font-mono bg-slate-900/50 p-2 rounded border border-slate-700 text-industrial-300">
                      {step.odooRef}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
