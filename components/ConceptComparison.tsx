"use client";

import { motion } from "framer-motion";
import { FileText, Hammer, CheckCircle2, Clock, Users, Database } from "lucide-react";
import clsx from "clsx";

export default function ConceptComparison() {
  const cards = [
    {
      title: "أمر التصنيع (MO)",
      subtitle: "Manufacturing Order",
      icon: <FileText className="w-10 h-10 text-white" />,
      color: "bg-industrial-600",
      description: "الوثيقة الإدارية والمالية التي تحدد 'ماذا' سننتج و 'كم' سيكلف.",
      features: [
        "يحدد المنتج والكمية (BOM)",
        "يحجز المواد الخام (Stock Move)",
        "يجمع التكلفة النهائية (خامات + تشغيل)",
        "المسؤول: مدير الإنتاج / التخطيط"
      ]
    },
    {
      title: "أمر التشغيل (WO)",
      subtitle: "Work Order",
      icon: <Hammer className="w-10 h-10 text-white" />,
      color: "bg-factory-warning",
      textColor: "text-slate-900",
      description: "المهمة التنفيذية الفعلية التي تحدد 'كيف' و 'متى' سننتج في الورشة.",
      features: [
        "مرتبط بمركز عمل (Work Center)",
        "يسجل الوقت الفعلي (Real Duration)",
        "يظهر في تطبيق الورشة (Shop Floor)",
        "المسؤول: فني التشغيل / المشرف"
      ]
    }
  ];

  return (
    <section className="py-20 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">الفرق الجوهري</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            في Odoo 18، العلاقة بين MO و WO هي علاقة &quot;تخطيط&quot; مقابل &quot;تنفيذ&quot;. 
            لا يمكن وجود WO بدون MO، ولكن يمكن وجود MO بدون WO (تصنيع بسيط).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow border border-slate-100 group"
            >
              <div className={clsx("p-6 flex items-center justify-between", card.color)}>
                <div>
                  <h3 className={clsx("text-2xl font-bold", card.textColor || "text-white")}>{card.title}</h3>
                  <p className={clsx("opacity-90 font-medium", card.textColor || "text-white")}>{card.subtitle}</p>
                </div>
                <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                  {card.icon}
                </div>
              </div>

              <div className="p-8 space-y-6">
                <p className="text-lg text-slate-700 font-medium leading-relaxed">
                  {card.description}
                </p>

                <div className="space-y-4">
                  {card.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={clsx("w-5 h-5 mt-1 shrink-0", idx === 0 ? "text-industrial-600" : "text-amber-500")} />
                      <span className="text-slate-600">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Metaphor Strip */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-full text-blue-600">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500">البيانات</p>
              <p className="font-bold text-slate-800">MO يستهلك مخزون</p>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="bg-amber-100 p-3 rounded-full text-amber-600">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500">الوقت</p>
              <p className="font-bold text-slate-800">WO يستهلك قدرة إنتاجية</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="bg-emerald-100 p-3 rounded-full text-emerald-600">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500">التفاعل</p>
              <p className="font-bold text-slate-800">MO للمكتب، WO للورشة</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
