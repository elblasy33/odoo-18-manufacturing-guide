"use client";

import { motion } from "framer-motion";
import { TrendingUp, Activity, CheckSquare, BarChart3, AlertTriangle, ArrowRight } from "lucide-react";

export default function BusinessImpact() {
  const metrics = [
    {
      title: "دقة التكلفة",
      before: "تقديرية (خامات فقط)",
      after: "فعلية (خامات + تشغيل + فاقد)",
      change: "+45%",
      icon: <TrendingUp className="w-6 h-6 text-emerald-500" />,
      color: "border-emerald-200 bg-emerald-50"
    },
    {
      title: "كشف الاختناقات",
      before: "غير معروف",
      after: "تحديد دقيق للمرحلة الأبطأ",
      change: "100%",
      icon: <Activity className="w-6 h-6 text-amber-500" />,
      color: "border-amber-200 bg-amber-50"
    },
    {
      title: "الرقابة على الجودة",
      before: "فحص نهائي فقط",
      after: "فحص مرحلي لكل WO",
      change: "Zero Defects",
      icon: <CheckSquare className="w-6 h-6 text-blue-500" />,
      color: "border-blue-200 bg-blue-50"
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">أثر تطبيق Odoo 18 الصحيح</h2>
          <p className="text-slate-600">الفرق بين إدارة &quot;دفترية&quot; وإدارة &quot;رقمية ذكية&quot;</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className={`relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all border ${metric.color}`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-white rounded-xl shadow-sm">
                  {metric.icon}
                </div>
                <div className="text-2xl font-bold text-slate-800">{metric.change}</div>
              </div>
              
              <h3 className="text-xl font-bold text-slate-800 mb-4">{metric.title}</h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-400 text-sm line-through">
                  <AlertTriangle className="w-4 h-4" />
                  {metric.before}
                </div>
                <div className="flex items-center gap-2 text-slate-700 font-medium text-lg">
                  <ArrowRight className="w-5 h-5 text-industrial-500" />
                  {metric.after}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 bg-slate-900 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-6">جاهز لتحويل مصنعك؟</h3>
            <p className="text-slate-300 mb-8 text-lg">
              استخدام أوامر التشغيل (WO) مع تطبيق الورشة (Shop Floor) في Odoo 18 ينقل مصنعك من مجرد &quot;مكان إنتاج&quot; إلى &quot;منظومة ذكية&quot; قابلة للقياس والتحسين المستمر.
            </p>
            <button className="bg-industrial-500 hover:bg-industrial-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-industrial-500/30 flex items-center gap-2 mx-auto">
              <BarChart3 className="w-6 h-6" />
              ابدأ تجربة Odoo 18 Manufacturing
            </button>
          </div>
          
          {/* Decorative blurred circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-industrial-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-factory-warning/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
      </div>
    </section>
  );
}
