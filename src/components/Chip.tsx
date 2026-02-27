import React from 'react';
import { C } from '../tokens';

interface ChipProps {
  label: string;
  colorType?: 'primary' | 'accent' | 'secondary';
}

export const Chip: React.FC<ChipProps> = ({ label, colorType = 'accent' }) => (
  <div 
    className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white inline-flex items-center justify-center shadow-sm"
    style={{ backgroundColor: C.Colors[colorType] }}
  >
    {label}
  </div>
);
