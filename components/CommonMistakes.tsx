"use client";

import { motion } from "framer-motion";
import { AlertTriangle, XCircle, AlertCircle } from "lucide-react";

export default function CommonMistakes() {
  const mistakes = [
    {
      title: "خطأ: BOM واحدة لكل شيء",
      desc: "دمج مرحلة المعجون والدهان في BOM واحدة.",
      impact: "فقدان القدرة على تتبع مخزون المعجون، وصعوبة جدولة الخلاطات.",
      icon: <XCircle className="w-8 h-8 text-red-500" />
    },
    {
      title: "خطأ: عدم استخدام Routing",
      desc: "إنشاء MO بدون تحديد عمليات (Operations).",
      impact: "لن تظهر أوامر تشغيل (WO) ولن يُحسب زمن الماكينات وتكلفتها.",
      icon: <AlertCircle className="w-8 h-8 text-amber-500" />
    },
    {
      title: "خطأ: تجاهل Shop Floor",
      desc: "الاعتماد على الورق بدلاً من التابلت في الورشة.",
      impact: "تأخر البيانات، أخطاء إدخال يدوي، وعدم دقة التكلفة الفعلية.",
      icon: <AlertTriangle className="w-8 h-8 text-orange-500" />
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">أخطاء شائعة في التطبيق</h2>
          <p className="text-slate-600">تجنب هذه الممارسات لضمان نجاح نظام Odoo 18</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {mistakes.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-red-500 hover:-translate-y-2 transition-transform"
            >
              <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                {item.icon}
              </div>
              <h3 className="font-bold text-xl text-slate-800 text-center mb-4">{item.title}</h3>
              <p className="text-slate-600 text-center mb-4 text-sm font-medium">{item.desc}</p>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <p className="text-xs text-slate-500 text-center leading-relaxed">
                  <span className="font-bold text-red-600 block mb-1">الأثر السلبي:</span>
                  {item.impact}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
