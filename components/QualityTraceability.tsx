"use client";

import { motion } from "framer-motion";
import { QrCode, Search, FileCheck, ArrowLeft } from "lucide-react";

export default function QualityTraceability() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">التتبع والجودة (Traceability)</h2>
          <p className="text-slate-600">كيف تتبع مشكلة في جالون دهان إلى كيس صبغة محدد؟</p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-5xl mx-auto">
          
          {/* Step 1: Raw Material */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 w-full md:w-80 relative"
          >
            <div className="absolute -top-4 -right-4 bg-industrial-600 text-white p-2 rounded-lg shadow-md">
              <QrCode className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-2">خامة (صبغة)</h3>
            <div className="bg-slate-100 p-3 rounded font-mono text-sm text-slate-600 mb-2">
              Lot: R-2023-001
            </div>
            <p className="text-sm text-slate-500">تم الاستلام من المورد بتاريخ 1/1/2024</p>
          </motion.div>

          {/* Arrow */}
          <div className="hidden md:block">
            <ArrowLeft className="w-8 h-8 text-slate-300" />
          </div>

          {/* Step 2: Semi Finished */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-2xl shadow-lg border-2 border-industrial-100 w-full md:w-80 relative"
          >
             <div className="absolute -top-4 -right-4 bg-amber-500 text-white p-2 rounded-lg shadow-md">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-2">MO: معجون</h3>
            <div className="bg-amber-50 p-3 rounded font-mono text-sm text-amber-700 mb-2">
              Consumed: R-2023-001
              <br/>
              Produced: P-Batch-55
            </div>
            <p className="text-sm text-slate-500">تم تسجيل الاستهلاك في Shop Floor</p>
          </motion.div>

          {/* Arrow */}
          <div className="hidden md:block">
            <ArrowLeft className="w-8 h-8 text-slate-300" />
          </div>

          {/* Step 3: Final Product */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 w-full md:w-80 relative"
          >
             <div className="absolute -top-4 -right-4 bg-emerald-500 text-white p-2 rounded-lg shadow-md">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-800 mb-2">MO: دهان نهائي</h3>
            <div className="bg-emerald-50 p-3 rounded font-mono text-sm text-emerald-700 mb-2">
              Consumed: P-Batch-55
              <br/>
              Produced: F-Gallon-99
            </div>
            <p className="text-sm text-slate-500">العميل استلم F-Gallon-99</p>
          </motion.div>

        </div>

        <div className="mt-12 text-center max-w-2xl mx-auto bg-blue-50 p-6 rounded-xl border border-blue-100">
          <h4 className="font-bold text-blue-800 mb-2">تقرير التتبع (Traceability Report)</h4>
          <p className="text-blue-600 text-sm">
            في Odoo 18، بضغطة واحدة على زر &quot;Traceability&quot; في أمر التصنيع أو إذن الصرف، يمكنك رؤية هذه الشجرة كاملة (Upstream & Downstream).
          </p>
        </div>
      </div>
    </section>
  );
}
