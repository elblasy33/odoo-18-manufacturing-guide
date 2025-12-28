"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function PaintLabMetricsCharts() {
  const { t } = useLanguage();

  const grindData = [
    { name: '< 20 μm', value: 70, color: '#22c55e' }, // Pass
    { name: '20-30 μm', value: 20, color: '#fbbf24' }, // Warning
    { name: '> 30 μm', value: 10, color: '#ef4444' }, // Fail
  ];

  const viscosityData = [
    { name: 'Batch A', viscosity: 95, target: 100 },
    { name: 'Batch B', viscosity: 110, target: 100 }, // High
    { name: 'Batch C', viscosity: 85, target: 100 }, // Low
    { name: 'Batch D', viscosity: 102, target: 100 },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-8">
      
      {/* Grind Gauge Chart */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
        <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-4 text-center">
          {t('quality.metrics.grind')} (Distribution)
        </h4>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={grindData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {grindData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Viscosity Chart */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
        <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-4 text-center">
          {t('quality.metrics.viscosity')} (vs Target)
        </h4>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={viscosityData}>
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }}
              />
              <Legend />
              <Bar dataKey="viscosity" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Actual" />
              <Bar dataKey="target" fill="#94a3b8" radius={[4, 4, 0, 0]} name="Target (100 KU)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
