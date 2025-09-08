import React from 'react';
import { cn } from '@/lib/utils';
import { useRippleEffect, useHoverAnimation } from '../../hooks/useAnimations';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'default' | 'lg';
  children: React.ReactNode;
  enableRipple?: boolean;
  enableHover?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'default',
  className,
  children,
  enableRipple = true,
  enableHover = true,
  ...props
}) => {
  const rippleRef = useRippleEffect();
  const hoverRef = useHoverAnimation(1.05);
  
  // Combine refs
  const combinedRef = (el: HTMLButtonElement) => {
    if (enableRipple && rippleRef.current !== el) {
      // @ts-ignore
      rippleRef.current = el;
    }
    if (enableHover && hoverRef.current !== el) {
      // @ts-ignore
      hoverRef.current = el;
    }
  };
  
  const baseStyles = 'font-medium font-sans transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 relative overflow-hidden group transform active:scale-95';
  
  const variants = {
    // Subtle hover: only slight opacity change, no large color jump
    primary: 'bg-brand-accent-green text-white hover:opacity-90 focus:ring-brand-accent-green shadow-md hover:shadow-lg',
    // Keep text green on hover; light tint background
    secondary: 'bg-white text-brand-accent-green border-2 border-brand-accent-green hover:bg-brand-accent-green/10 hover:text-brand-accent-green focus:ring-brand-accent-green shadow-sm hover:shadow-md'
  };
  
  const sizes = {
    default: 'px-6 py-3 text-base md:text-lg',
    lg: 'px-8 py-4 text-lg md:text-xl'
  };
  
  return (
    <button
      ref={combinedRef}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300"></div>
      
      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};

export default Button;