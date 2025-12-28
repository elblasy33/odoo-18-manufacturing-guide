"use client";

import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from "recharts";
import { TrendingUp, DollarSign, Clock } from "lucide-react";

export default function CostAnalytics() {
  const barData = [
    { name: "خامات", cost: 4500, color: "#38bdf8" },
    { name: "تشغيل (WO)", cost: 1200, color: "#fbbf24" },
    { name: "فاقد", cost: 300, color: "#ef4444" },
    { name: "إجمالي", cost: 6000, color: "#22c55e" },
  ];

  const pieData = [
    { name: "معجون (MO 1)", value: 65, fill: "#0ea5e9" },
    { name: "إضافات (MO 2)", value: 20, fill: "#6366f1" },
    { name: "عمالة/ماكينات (WO)", value: 15, fill: "#fbbf24" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">تحليل التكلفة</h2>
          <p className="text-slate-600">كيف يساهم كل من MO و WO في بناء تكلفة الجالون النهائي</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Bar Chart Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">هيكل تكلفة الجالون</h3>
                <p className="text-sm text-slate-500">مقارنة العناصر المكونة للتكلفة</p>
              </div>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={80} tick={{ fill: '#64748b', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="cost" radius={[0, 4, 4, 0]} barSize={30}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Pie Chart Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100"
          >
             <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-amber-100 rounded-lg text-amber-600">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">توزيع المصادر</h3>
                <p className="text-sm text-slate-500">نسبة مساهمة كل مرحلة</p>
              </div>
            </div>

            <div className="h-[300px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
          <div className="bg-industrial-50 p-6 rounded-xl border border-industrial-100 text-center">
            <div className="text-3xl font-bold text-industrial-600 mb-1">65%</div>
            <div className="text-sm text-industrial-800 font-medium">تكلفة خامات (MO)</div>
          </div>
          <div className="bg-amber-50 p-6 rounded-xl border border-amber-100 text-center">
             <div className="text-3xl font-bold text-amber-600 mb-1">20%</div>
            <div className="text-sm text-amber-800 font-medium">تكلفة تشغيل (WO)</div>
          </div>
          <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 text-center">
             <div className="text-3xl font-bold text-emerald-600 mb-1">15%</div>
            <div className="text-sm text-emerald-800 font-medium">تكاليف غير مباشرة</div>
          </div>
        </div>
      </div>
    </section>
  );
}
