import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FrameworkGuide } from '@/data/content';
interface FrameworkCardProps {
  framework: FrameworkGuide;
  onClick: (framework: FrameworkGuide) => void;
}
export function FrameworkCard({ framework, onClick }: FrameworkCardProps) {
  const Icon = framework.icon;
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      whileTap={{ scale: 0.98 }}
      className="group relative bg-card hover:bg-accent/50 border border-border rounded-xl p-6 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-glow"
      onClick={() => onClick(framework)}
    >
      <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-white shadow-md", framework.color)}>
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold font-heading mb-2 group-hover:text-primary transition-colors">
        {framework.name}
      </h3>
      <p className="text-muted-foreground text-sm font-sans leading-relaxed mb-4 line-clamp-2">
        {framework.description}
      </p>
      <div className="flex items-center text-primary text-sm font-medium mt-auto">
        <span>��رض الدليل</span>
        <ArrowLeft size={16} className="mr-2 transition-transform group-hover:-translate-x-1" />
      </div>
    </motion.div>
  );
}