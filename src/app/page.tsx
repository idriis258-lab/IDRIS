'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import Scene from '@/components/three/Scene';
import Dressing from '@/components/three/Dressing';
import Wound from '@/components/three/Wound';
import ParticleSystem from '@/components/three/ParticleSystem';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { BioluminescentButton, GlassCard } from '@/components/UI';
import Dashboard from '@/components/Dashboard';
import DoctorPortal from '@/components/DoctorPortal';
import { MagneticButton } from '@/components/MagneticButton';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

export default function Home() {
  useSmoothScroll();
  const { t } = useLanguage();
  const scrollProgress = useScrollProgress();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const springMouseX = useSpring(mousePos.x, { stiffness: 100, damping: 30 });
  const springMouseY = useSpring(mousePos.y, { stiffness: 100, damping: 30 });

  const dressingOpacity = useTransform(scrollYProgress, [0, 0.4, 0.5], [1, 1, 0]);
  const woundOpacity = useTransform(scrollYProgress, [0.4, 0.5, 0.8, 0.9], [0, 1, 1, 0]);
  const dressingScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.5]);

  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const section1Opacity = useTransform(scrollYProgress, [0.15, 0.25, 0.4, 0.5], [0, 1, 1, 0]);
  const section2Opacity = useTransform(scrollYProgress, [0.45, 0.55, 0.8, 0.9], [0, 1, 1, 0]);

  return (
    <main ref={containerRef} className="relative bg-medical-navy text-slate-100 min-h-[500vh]">
      <LanguageSwitcher />

      <div className="fixed inset-0 z-0">
        <Scene>
          <motion.group
            style={{
              opacity: dressingOpacity,
              scale: dressingScale,
              rotateY: springMouseX,
              rotateX: springMouseY.get() * -0.5
            }}
          >
            <Dressing scrollProgress={scrollProgress * 2.5} />
          </motion.group>

          <motion.group
            style={{
              opacity: woundOpacity,
              rotateY: springMouseX.get() * 0.2,
              rotateX: springMouseY.get() * -0.1
            }}
          >
            <Wound healingProgress={Math.max(0, (scrollProgress - 0.5) * 2)} />
          </motion.group>

          <ParticleSystem count={1500} />
        </Scene>
      </div>

      <div className="relative z-10">

        <section className="h-screen flex flex-col items-center justify-center text-center px-4">
          <motion.div style={{ opacity: heroOpacity }}>
            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-glow">
              HealSync
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 mb-10 max-w-2xl">
              {t('hero_subtitle')}
            </p>
            <MagneticButton>
              <BioluminescentButton>
                {t('explore')}
              </BioluminescentButton>
            </MagneticButton>
          </motion.div>
        </section>

        <section className="h-screen flex items-center px-8 md:px-24">
          <motion.div
            style={{ opacity: section1Opacity }}
            className="max-w-xl"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-glow">
              {t('layers_title')}
            </h2>
            <div className="space-y-6">
              {[
                { title: t('layer_biosensors'), desc: "Real-time biochemical monitoring" },
                { title: t('layer_hydrogel'), desc: "Optimal moisture balance" },
                { title: t('layer_chip'), desc: "Seamless wireless connectivity" },
                { title: t('layer_drug'), desc: "Targeted pharmaceutical release" }
              ].map((item, i) => (
                <GlassCard key={i} className="group hover:border-medical-cyan transition-colors">
                  <h3 className="text-xl font-bold text-medical-cyan mb-1">{item.title}</h3>
                  <p className="text-slate-400">{item.desc}</p>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="h-screen flex items-center justify-end px-8 md:px-24">
          <motion.div
            style={{ opacity: section2Opacity }}
            className="max-w-xl text-right"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-glow">
              {t('digital_twin_title')}
            </h2>
            <p className="text-xl text-slate-400 mb-8">
              {t('digital_twin_desc')}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: t('temp'), value: "37.2°C" },
                { label: t('ph'), value: "7.4" },
                { label: t('oxygen'), value: "98%" },
                { label: t('humidity'), value: "45%" }
              ].map((stat, i) => (
                <div key={i} className="p-4 border border-medical-glass-border rounded-xl bg-medical-glass">
                  <div className="text-sm text-slate-500 uppercase tracking-widest">{stat.label}</div>
                  <div className="text-2xl font-mono text-medical-cyan">{stat.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="min-h-screen py-20">
          <Dashboard />
        </section>

        <section className="min-h-screen py-20 bg-gradient-to-b from-transparent to-medical-navy/50">
          <DoctorPortal />
        </section>

        <section className="h-screen flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl md:text-7xl font-bold mb-8 text-glow">
              {t('future_vision')}
            </h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="p-8 border border-medical-cyan/20 rounded-2xl bg-medical-glass">
                  <div className="text-3xl font-bold text-medical-cyan mb-2">10M+</div>
                  <div className="text-slate-400">Patients Connected</div>
               </div>
               <div className="p-8 border border-medical-cyan/20 rounded-2xl bg-medical-glass">
                  <div className="text-3xl font-bold text-medical-cyan mb-2">99.9%</div>
                  <div className="text-slate-400">Accuracy Rate</div>
               </div>
               <div className="p-8 border border-medical-cyan/20 rounded-2xl bg-medical-glass">
                  <div className="text-3xl font-bold text-medical-cyan mb-2">-40%</div>
                  <div className="text-slate-400">Healing Time</div>
               </div>
            </div>
          </motion.div>
        </section>

        <footer className="py-12 text-center border-t border-medical-glass-border">
           <div className="text-2xl font-bold text-glow mb-4">HealSync</div>
           <div className="text-slate-500 text-sm">© 2035 HealSync Technologies. All rights reserved.</div>
        </footer>

      </div>
    </main>
  );
}
