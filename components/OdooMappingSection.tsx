"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, FileSpreadsheet, Settings2, TabletSmartphone, Share2 } from "lucide-react";
import clsx from "clsx";

export default function OdooMappingSection() {
  const mappings = [
    {
      title: "Manufacturing Order (MO)",
      icon: <FileSpreadsheet className="w-8 h-8 text-blue-500" />,
      path: "Manufacturing > Operations > Manufacturing Orders",
      desc: "الشاشة الرئيسية لإدارة أوامر التصنيع. تظهر حالة المكونات (Available/Not Available) وحالة العمل.",
      color: "border-blue-500 bg-blue-50"
    },
    {
      title: "Work Order (WO) - Shop Floor",
      icon: <TabletSmartphone className="w-8 h-8 text-amber-500" />,
      path: "Manufacturing > Shop Floor",
      desc: "واجهة الورشة الجديدة في Odoo 18. شاشة تعمل باللمس للفنيين لتسجيل الوقت والمواد المستهلكة.",
      color: "border-amber-500 bg-amber-50"
    },
    {
      title: "Bill of Materials (BOM)",
      icon: <Share2 className="w-8 h-8 text-indigo-500" />,
      path: "Manufacturing > Products > Bills of Materials",
      desc: "تحدد المكونات (Components) والعمليات (Operations) في مكان واحد. يمكن تحديد نوعها (Manufacture this product).",
      color: "border-indigo-500 bg-indigo-50"
    },
    {
      title: "Work Centers",
      icon: <LayoutDashboard className="w-8 h-8 text-slate-600" />,
      path: "Manufacturing > Configuration > Work Centers",
      desc: "تعريف الماكينات أو محطات العمل (مثل: الخلاط، خط التعبئة). تحدد تكلفة الساعة والسعة الإنتاجية.",
      color: "border-slate-500 bg-slate-50"
    },
    {
      title: "Operations (Routing)",
      icon: <Settings2 className="w-8 h-8 text-emerald-500" />,
      path: "Inside BOM > Operations Tab",
      desc: "تسلسل الخطوات التشغيلية. كل عملية هنا تتحول إلى WO عند تأكيد أمر التصنيع.",
      color: "border-emerald-500 bg-emerald-50"
    }
  ];

  return (
    <section className="py-20 bg-slate-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">الخريطة داخل Odoo 18</h2>
          <p className="text-slate-600">أين تجد هذه المفاهيم في النظام؟</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {mappings.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-slate-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={clsx("p-3 rounded-lg", item.color)}>
                  {item.icon}
                </div>
                <div className="text-xs font-mono text-slate-400 bg-slate-50 px-2 py-1 rounded">
                  Odoo 18
                </div>
              </div>
              
              <h3 className="font-bold text-lg text-slate-800 mb-2">{item.title}</h3>
              <div className="text-xs font-semibold text-industrial-600 mb-3 font-mono bg-slate-50 p-2 rounded border border-slate-100 block">
                {item.path}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
