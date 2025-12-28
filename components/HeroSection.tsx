"use client";

import { motion } from "framer-motion";
import { PlayCircle, Building2, Sparkles, FileCheck, Target, ChevronDown, Factory, Layers, AlertTriangle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useState } from "react";

export default function HeroSection() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'partners' | 'nature' | 'scope'>('partners');

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-industrial-600/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        </div>

        <div className="relative z-10 container mx-auto px-6 py-20">
          {/* Logo & Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center mb-12"
          >
            {/* Partners Logos */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 relative rounded-2xl p-2 shadow-2xl shadow-industrial-500/20 bg-slate-800/50 backdrop-blur-sm border border-slate-700">
                <Image src="/images/elblasy.png" alt="elblasy.app" fill className="object-contain p-1" />
              </div>
              <Sparkles className="w-6 h-6 text-industrial-400" />
              <div className="w-16 h-16 relative rounded-2xl p-2 shadow-2xl shadow-industrial-500/20 bg-slate-800/50 backdrop-blur-sm border border-slate-700">
                <Image src="/images/4mcoatings-logo.png" alt="4M Coatings" fill className="object-contain p-1" />
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-industrial-600/20 border border-industrial-500/50 text-industrial-300 text-sm font-medium backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              {t('hero.badge')}
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {t('hero.title.mo')} <span className="text-industrial-400">MO</span>
              <br />
              <span className="text-slate-400">vs</span> {t('hero.title.wo')} <span className="text-amber-400">WO</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              {t('hero.desc')}
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            <Link href="/master-data" className="group flex items-center gap-2 bg-gradient-to-r from-industrial-600 to-industrial-500 hover:from-industrial-500 hover:to-industrial-400 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-industrial-600/30 hover:shadow-industrial-500/40 hover:scale-105">
              <PlayCircle className="w-5 h-5" />
              {t('hero.start_tour')}
            </Link>
            <Link href="/master-data" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-medium backdrop-blur-sm transition-all border border-white/10 hover:border-white/20">
              <Layers className="w-5 h-5" />
              {t('hero.view_components')}
            </Link>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{ delay: 1, repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center text-slate-500"
          >
            <span className="text-sm mb-2">{language === 'ar' ? 'اكتشف المزيد' : 'Discover More'}</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </div>
      </section>

      {/* Study Context Section */}
      <section className="relative py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('context.title')}</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">{t('context.subtitle')}</p>
          </motion.div>

          {/* Partners Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8 mb-16"
          >
            {/* elblasy.app Card */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-industrial-600/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
              <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-industrial-500/50 transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 relative rounded-xl p-2 bg-slate-800/50 border border-slate-700">
                    <Image src="/images/elblasy.png" alt="elblasy.app" fill className="object-contain p-1" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">elblasy.app</h3>
                    <span className="inline-flex items-center gap-1 text-sm text-industrial-400">
                      <Building2 className="w-4 h-4" />
                      {t('context.partners.executor')}
                    </span>
                  </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {t('context.partners.executor_desc')}
                </p>
              </div>
            </div>

            {/* 4M Coatings Card */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
              <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-amber-500/50 transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 relative rounded-xl p-2 bg-slate-800/50 border border-slate-700">
                    <Image src="/images/4mcoatings-logo.png" alt="4M Coatings" fill className="object-contain p-1" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">4M Coatings</h3>
                    <span className="inline-flex items-center gap-1 text-sm text-amber-400">
                      <Factory className="w-4 h-4" />
                      {t('context.partners.factory')}
                    </span>
                  </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {t('context.partners.factory_desc')}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Study Importance Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-emerald-900/40 to-teal-900/40 rounded-2xl p-8 border border-emerald-500/30 mb-16"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-emerald-500/20 rounded-xl shrink-0">
                <FileCheck className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-bold text-emerald-300 text-xl mb-3">{t('context.outcome.title')}</h3>
                <p className="text-emerald-100/80 leading-relaxed">{t('context.outcome.desc')}</p>
              </div>
            </div>
          </motion.div>

          {/* Interactive Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Tab Buttons */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {[
                { id: 'nature', label: t('context.nature.title'), icon: <Target className="w-4 h-4" /> },
                { id: 'scope', label: t('context.scope.title'), icon: <Layers className="w-4 h-4" /> },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${activeTab === tab.id
                    ? 'bg-industrial-600 text-white shadow-lg shadow-industrial-600/30'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                    }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
              {activeTab === 'nature' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-industrial-600/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-industrial-400 text-xs font-bold">{i}</span>
                      </div>
                      <p className="text-slate-300">{t(`context.nature.point${i}`)}</p>
                    </div>
                  ))}
                </motion.div>
              )}
              {activeTab === 'scope' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-amber-600/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-amber-400 text-xs font-bold">{i}</span>
                      </div>
                      <p className="text-slate-300">{t(`context.scope.point${i}`)}</p>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-amber-900/20 border border-amber-600/30 rounded-2xl p-6 flex items-start gap-4"
          >
            <div className="p-2 bg-amber-600/20 rounded-lg shrink-0">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h4 className="font-bold text-amber-300 mb-2">{t('context.disclaimer.title')}</h4>
              <p className="text-amber-200/70 text-sm leading-relaxed">{t('context.disclaimer.text')}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Overview Section */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">{t('hero.process.title')}</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 space-y-6"
          >
            <p className="text-slate-300 leading-relaxed text-lg">{t('hero.process.desc1')}</p>
            <p className="text-slate-300 leading-relaxed text-lg">{t('hero.process.desc2')}</p>
          </motion.div>

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link href="/master-data" className="inline-flex items-center gap-3 bg-gradient-to-r from-industrial-600 to-industrial-500 hover:from-industrial-500 hover:to-industrial-400 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-industrial-600/30 hover:shadow-industrial-500/40 hover:scale-105">
              <PlayCircle className="w-6 h-6" />
              {t('hero.start_tour')}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
