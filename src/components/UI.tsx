'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div className={cn("glass-morphism rounded-2xl p-6 glow-cyan", className)}>
      {children}
    </div>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  glow?: boolean;
}

export function BioluminescentButton({
  children,
  className,
  variant = 'primary',
  glow = true,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative px-8 py-3 rounded-full font-bold transition-all duration-300",
        variant === 'primary'
          ? "bg-medical-cyan text-medical-navy"
          : "border border-medical-cyan text-medical-cyan bg-transparent",
        glow && "shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)]",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
