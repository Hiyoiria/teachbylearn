import { useEffect, useRef } from 'react';
import {
  initScrollAnimations,
  createFloatingStars,
  pageLoadAnimation,
  initParallaxEffect,
  initMouseFollowEffect,
  createRippleEffect
} from '../utils/animations';

// Hook for scroll animations
export const useScrollAnimation = () => {
  const elementRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    if (elementRef.current) {
      const element = elementRef.current;
      element.classList.add('animate-on-scroll');
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target as HTMLElement;
              target.classList.add('animate-fade-in-up');
              target.style.opacity = '1';
              target.style.transform = 'translateY(0)';
            }
          });
        },
        { threshold: 0.1 }
      );
      
      observer.observe(element);
      
      return () => observer.disconnect();
    }
  }, []);
  
  return elementRef;
};

// Hook for page-wide animations
export const usePageAnimations = (enableAll: boolean = true) => {
  useEffect(() => {
    if (!enableAll) return;
    
    let cleanupFunctions: (() => void)[] = [];
    
    // Initialize page load animation
    pageLoadAnimation();
    
    // Initialize scroll animations after a delay
    setTimeout(() => {
      const scrollObserver = initScrollAnimations();
      cleanupFunctions.push(() => scrollObserver.disconnect());
    }, 2000);
    
    // Initialize parallax effect
    const cleanupParallax = initParallaxEffect();
    cleanupFunctions.push(cleanupParallax);
    
    // Initialize mouse follow effect
    initMouseFollowEffect();
    
    // Create floating stars periodically
    const starInterval = setInterval(() => {
      createFloatingStars();
    }, 10000);
    cleanupFunctions.push(() => clearInterval(starInterval));
    
    // Initial floating stars
    setTimeout(createFloatingStars, 3000);
    
    return () => {
      cleanupFunctions.forEach(cleanup => cleanup());
    };
  }, [enableAll]);
};

// Hook for button ripple effects
export const useRippleEffect = () => {
  const buttonRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;
    
    const handleClick = (event: MouseEvent) => {
      createRippleEffect(button, event);
    };
    
    button.addEventListener('click', handleClick);
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    
    return () => {
      button.removeEventListener('click', handleClick);
    };
  }, []);
  
  return buttonRef;
};

// Hook for staggered animations
export const useStaggeredAnimation = (delay: number = 100) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = Array.from(entry.target.children) as HTMLElement[];
            children.forEach((child, index) => {
              child.style.opacity = '0';
              child.style.transform = 'translateY(20px)';
              child.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
              
              setTimeout(() => {
                child.style.opacity = '1';
                child.style.transform = 'translateY(0)';
              }, index * delay);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    
    observer.observe(container);
    
    return () => observer.disconnect();
  }, [delay]);
  
  return containerRef;
};

// Hook for hover animations
export const useHoverAnimation = (scale: number = 1.05) => {
  const elementRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    
    element.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    
    const handleMouseEnter = () => {
      element.style.transform = `scale(${scale})`;
    };
    
    const handleMouseLeave = () => {
      element.style.transform = 'scale(1)';
    };
    
    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [scale]);
  
  return elementRef;
};

// Export all hooks
export default {
  useScrollAnimation,
  usePageAnimations,
  useRippleEffect,
  useStaggeredAnimation,
  useHoverAnimation
};