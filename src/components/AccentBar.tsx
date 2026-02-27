import React from 'react';
import { C } from '../tokens';

interface AccentBarProps {
  width?: string;
  height?: string;
  direction?: 'horizontal' | 'vertical';
}

export const AccentBar: React.FC<AccentBarProps> = ({ 
  width = '100%', 
  height = '2px', 
  direction = 'horizontal' 
}) => (
  <div 
    className="rounded-full"
    style={{ 
      width: direction === 'horizontal' ? width : height, 
      height: direction === 'horizontal' ? height : width, 
      background: `linear-gradient(${direction === 'horizontal' ? 'to right' : 'to bottom'}, ${C.Colors.accent}, transparent)` 
    }} 
  />
);
