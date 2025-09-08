// Animation utilities for the LearnbyTeach landing page

// Scroll-triggered animation observer
export class ScrollAnimationObserver {
  private observer: IntersectionObserver;
  private elements: Map<Element, AnimationConfig> = new Map();

  constructor() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const config = this.elements.get(entry.target);
          if (entry.isIntersecting && config) {
            this.animateElement(entry.target as HTMLElement, config);
            if (!config.repeat) {
              this.observer.unobserve(entry.target);
              this.elements.delete(entry.target);
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );
  }

  addElement(element: Element, config: AnimationConfig) {
    this.elements.set(element, config);
    this.observer.observe(element);
  }

  private animateElement(element: HTMLElement, config: AnimationConfig) {
    element.style.transition = `all ${config.duration || '0.6s'} ${config.easing || 'ease-out'}`;
    element.style.opacity = '1';
    element.style.transform = 'translateY(0) scale(1)';
    
    if (config.className) {
      element.classList.add(config.className);
    }
  }

  disconnect() {
    this.observer.disconnect();
    this.elements.clear();
  }
}

// Animation configuration interface
interface AnimationConfig {
  duration?: string;
  easing?: string;
  delay?: string;
  repeat?: boolean;
  className?: string;
}

// Initialize scroll animations when DOM is ready
export const initScrollAnimations = () => {
  const scrollObserver = new ScrollAnimationObserver();
  
  // Add scroll animations to sections
  document.querySelectorAll('.animate-on-scroll').forEach((element) => {
    const el = element as HTMLElement;
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px) scale(0.98)';
    
    scrollObserver.addElement(element, {
      duration: '0.8s',
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    });
  });
  
  return scrollObserver;
};

// Staggered animation for multiple elements
export const staggerAnimation = (elements: NodeListOf<Element>, delay: number = 100) => {
  elements.forEach((element, index) => {
    const el = element as HTMLElement;
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      el.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * delay);
  });
};

// Floating elements animation
export const createFloatingStars = () => {
  const container = document.body;
  const starCount = 15;
  
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.innerHTML = '✨';
    star.className = 'fixed pointer-events-none z-0 text-yellow-300 opacity-20';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.fontSize = (Math.random() * 10 + 8) + 'px';
    star.style.animationDelay = Math.random() * 4 + 's';
    star.style.animationDuration = (Math.random() * 3 + 2) + 's';
    star.classList.add('animate-pulse');
    
    // Random gentle movement
    const moveX = (Math.random() - 0.5) * 20;
    const moveY = (Math.random() - 0.5) * 20;
    star.style.animation += `, floatRandom ${4 + Math.random() * 2}s ease-in-out infinite alternate`;
    
    container.appendChild(star);
    
    // Remove stars after some time to prevent buildup
    setTimeout(() => {
      if (star.parentNode) {
        star.parentNode.removeChild(star);
      }
    }, 30000);
  }
};

// Button ripple effect
export const createRippleEffect = (button: HTMLElement, event: MouseEvent) => {
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;
  
  const ripple = document.createElement('span');
  ripple.style.cssText = `
    position: absolute;
    width: ${size}px;
    height: ${size}px;
    left: ${x}px;
    top: ${y}px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    transform: scale(0);
    animation: ripple 0.6s ease-out;
    pointer-events: none;
  `;
  
  button.appendChild(ripple);
  
  setTimeout(() => {
    ripple.remove();
  }, 600);
};

// Page load animation
export const pageLoadAnimation = () => {
  // Create a simple loading animation
  const loader = document.createElement('div');
  loader.className = 'fixed inset-0 bg-white z-50 flex items-center justify-center transition-opacity duration-500';
  loader.innerHTML = `
    <div class="text-center">
      <div class="animate-bounce text-4xl mb-4">✨</div>
  <div class="text-fresh-green font-sans font-semibold">LearnbyTeach</div>
      <div class="w-16 h-1 bg-fresh-green/20 rounded-full mx-auto mt-2 overflow-hidden">
        <div class="h-full bg-fresh-green rounded-full animate-pulse" style="width: 0%; animation: loadingBar 1.5s ease-out forwards;"></div>
      </div>
    </div>
  `;
  
  document.body.appendChild(loader);
  
  // Remove loader after animation
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.remove();
    }, 500);
  }, 1800);
};

// Parallax scrolling effect
export const initParallaxEffect = () => {
  const parallaxElements = document.querySelectorAll('.parallax-element');
  
  const handleScroll = () => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach((element) => {
      const rate = scrolled * -0.5;
      const el = element as HTMLElement;
      el.style.transform = `translate3d(0, ${rate}px, 0)`;
    });
  };
  
  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
};

// Typewriter effect for text
export const typewriterEffect = (element: HTMLElement, text: string, speed: number = 100) => {
  element.textContent = '';
  let i = 0;
  
  const typing = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(typing);
    }
  }, speed);
};

// Mouse follow effect for decorative elements
export const initMouseFollowEffect = () => {
  let mouseX = 0;
  let mouseY = 0;
  let followerX = 0;
  let followerY = 0;
  
  const follower = document.createElement('div');
  follower.className = 'fixed pointer-events-none z-10 transition-opacity duration-300 opacity-0';
  follower.innerHTML = '⭐';
  follower.style.fontSize = '12px';
  document.body.appendChild(follower);
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    follower.style.opacity = '0.4';
  });
  
  document.addEventListener('mouseleave', () => {
    follower.style.opacity = '0';
  });
  
  const animate = () => {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    
    requestAnimationFrame(animate);
  };
  
  animate();
};

// Export all functions for easy import
export default {
  ScrollAnimationObserver,
  initScrollAnimations,
  staggerAnimation,
  createFloatingStars,
  createRippleEffect,
  pageLoadAnimation,
  initParallaxEffect,
  typewriterEffect,
  initMouseFollowEffect
};
