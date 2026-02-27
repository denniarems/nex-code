import React from 'react';
import { Check } from 'lucide-react';
import { C } from '../tokens';

interface TierCardProps {
  name: string;
  price: string;
  features: string[];
  isHighlighted?: boolean;
}

export const TierCard: React.FC<TierCardProps> = ({ name, price, features, isHighlighted }) => (
  <div className={`p-8 bg-white border-2 rounded-3xl shadow-2xl flex flex-col gap-6 ${isHighlighted ? 'border-blue-500' : 'border-slate-50'}`}>
    <div className="space-y-1">
      <div className="text-blue-600 text-xs font-black uppercase tracking-[0.2em]">{name}</div>
      <div className="text-5xl font-black text-slate-900 tracking-tighter" style={{ fontFamily: 'Sora' }}>{price}</div>
    </div>
    <div className="h-1.5 w-12 bg-blue-500 rounded-full" />
    <ul className="space-y-4">
      {features.map((feature, i) => (
        <li key={i} className="flex items-start gap-3 text-slate-600 text-sm font-medium leading-tight">
          <Check size={18} className="text-blue-500 shrink-0 mt-0.5" strokeWidth={3} />
          {feature}
        </li>
      ))}
    </ul>
  </div>
);
