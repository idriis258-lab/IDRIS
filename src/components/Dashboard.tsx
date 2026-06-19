'use client';

import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import { Thermometer, Droplets, Zap, ShieldAlert } from 'lucide-react';
import { GlassCard } from './UI';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-4xl md:text-6xl font-bold mb-12 text-center text-glow">
        {t('dashboard_title')}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <GlassCard className="md:col-span-2 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="w-64 h-64 rounded-full border-2 border-dashed border-medical-cyan/30"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute w-80 h-80 rounded-full border border-medical-cyan/10"
            />
          </div>

          <div className="relative z-10 text-center">
            <div className="text-sm uppercase tracking-tighter text-slate-500 mb-2">{t('healing_score')}</div>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              className="text-8xl font-black text-medical-cyan"
            >
              84
            </motion.div>
            <div className="text-xl text-medical-cyan/60 font-mono mt-2">OPTIMAL</div>
          </div>

          <div className="absolute bottom-8 left-8 right-8 grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-xs text-slate-500 uppercase">{t('recovery_time')}</div>
              <div className="text-lg font-bold">4.2 Days</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-slate-500 uppercase">{t('infection_risk')}</div>
              <div className="text-lg font-bold text-green-400">Low</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-slate-500 uppercase">Status</div>
              <div className="text-lg font-bold">Active</div>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-6">
          {[
            { icon: <Thermometer className="w-5 h-5" />, label: t('temp'), value: "37.2°C", color: "text-blue-400" },
            { icon: <Droplets className="w-5 h-5" />, label: t('humidity'), value: "45%", color: "text-cyan-400" },
            { icon: <Zap className="w-5 h-5" />, label: "Power", value: "92%", color: "text-yellow-400" },
            { icon: <ShieldAlert className="w-5 h-5" />, label: "Bio-Safety", value: "Secure", color: "text-green-400" }
          ].map((item, i) => (
            <GlassCard key={i} className="flex items-center gap-4 py-4">
              <div className={cn("p-3 rounded-lg bg-medical-navy", item.color)}>
                {item.icon}
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase">{item.label}</div>
                <div className="text-xl font-bold font-mono">{item.value}</div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
