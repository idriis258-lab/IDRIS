'use client';

import { motion } from 'framer-motion';
import { GlassCard } from './UI';
import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import { Users, TrendingUp, FileText, Activity } from 'lucide-react';

export default function DoctorPortal() {
  const { t } = useLanguage();

  const patients = [
    { name: "John Doe", id: "#8231", status: "Healing", progress: 75 },
    { name: "Sarah Smith", id: "#9102", status: "Stable", progress: 40 },
    { name: "Michael Chen", id: "#7721", status: "Critical", progress: 15 },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-20">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold text-glow">
            {t('doctor_portal')}
          </h2>
          <p className="text-slate-400 mt-2">Intelligent Command & Control</p>
        </div>
        <div className="flex gap-4">
            <GlassCard className="py-2 px-4 flex items-center gap-2">
                <Users className="w-4 h-4 text-medical-cyan" />
                <span className="text-sm font-bold">124 Patients</span>
            </GlassCard>
            <GlassCard className="py-2 px-4 flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-400" />
                <span className="text-sm font-bold">8 Live Alerts</span>
            </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold mb-4 uppercase tracking-widest text-slate-500">{t('patient_monitoring')}</h3>
          {patients.map((patient, i) => (
            <motion.div
              key={i}
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="flex items-center justify-between hover:border-medical-cyan/50 cursor-pointer transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-medical-cyan to-medical-navy flex items-center justify-center font-bold">
                    {patient.name[0]}
                  </div>
                  <div>
                    <div className="font-bold">{patient.name}</div>
                    <div className="text-xs text-slate-500">{patient.id}</div>
                  </div>
                </div>

                <div className="hidden md:block flex-1 mx-12">
                   <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${patient.progress}%` }}
                        className="h-full bg-medical-cyan shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                      />
                   </div>
                </div>

                <div className="text-right">
                  <div className={cn(
                    "text-sm font-bold",
                    patient.status === 'Critical' ? 'text-red-400' : 'text-medical-cyan'
                  )}>{patient.status}</div>
                  <div className="text-xs text-slate-500">{patient.progress}% Recovery</div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6">
           <h3 className="text-xl font-bold mb-4 uppercase tracking-widest text-slate-500">{t('predictive_analytics')}</h3>
           <GlassCard>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-medical-cyan" />
                <span className="font-bold">System Efficiency</span>
              </div>
              <div className="h-32 flex items-end gap-1">
                {[40, 70, 45, 90, 65, 80, 95].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    className="flex-1 bg-medical-cyan/20 border-t-2 border-medical-cyan"
                  />
                ))}
              </div>
           </GlassCard>

           <GlassCard>
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-medical-cyan" />
                <span className="font-bold">AI Reports</span>
              </div>
              <div className="text-sm text-slate-400 italic">
                &quot;Based on current trends, average healing time has decreased by 22% across all monitored patients.&quot;
              </div>
           </GlassCard>
        </div>
      </div>
    </div>
  );
}
