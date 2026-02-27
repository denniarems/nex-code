import React from 'react';
import * as Icons from 'lucide-react';
import { C } from '../tokens';

interface StatCardProps {
  stat: string;
  label: string;
  iconName?: keyof typeof Icons;
}

export const StatCard: React.FC<StatCardProps> = ({ stat, label, iconName }) => {
  const Icon = iconName ? (Icons[iconName] as any) : null;
  return (
    <div className="p-6 bg-white/90 backdrop-blur-md border border-slate-100 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      <div className="flex items-center gap-3 mb-3">
        {Icon && <Icon size={18} className="text-blue-500" strokeWidth={2.5} />}
        <span className="text-slate-500 text-[11px] font-bold uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-4xl font-extrabold text-slate-900 tracking-tight" style={{ fontFamily: 'Sora' }}>
        {stat}
      </div>
    </div>
  );
};
