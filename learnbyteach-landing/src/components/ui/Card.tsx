import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className }) => {
  return (
    <div className={cn(
      'border border-brand-border-gray rounded-md p-8 bg-white transition-shadow hover:shadow-sm',
      className
    )}>
      {children}
    </div>
  );
};

export default Card;