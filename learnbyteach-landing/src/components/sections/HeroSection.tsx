import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import Button from '../ui/Button';
import { useStaggeredAnimation } from '../../hooks/useAnimations';
import { HERO } from '@/content/copy';

const HeroSection: React.FC = () => {
  const statisticsRef = useStaggeredAnimation(200);
  
  return (
  <section className="bg-gradient-to-br from-fresh-green/5 via-white to-brand-blue/5 pt-40 pb-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
  {/* Decorative background removed per request */}
      
  {/* Removed multiple floating decorative icons to simplify background */}
      
      <div className="max-w-6xl mx-auto text-center relative">
  {/* Removed top badge per request */}
        
        {/* Main Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-off-black font-sans leading-[1.1] mb-10 animate-fade-in-up">
          <span className="text-brand-accent-green">{HERO.headingLine1}</span>
          <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mt-4 font-medium text-off-black/80">
            {HERO.headingLine2}
          </span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg md:text-xl lg:text-2xl text-off-black/70 font-sans leading-relaxed mb-12 max-w-4xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          {HERO.subtitle}
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 items-center justify-center mb-8 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          <Button 
            variant="primary" 
            size="lg" 
            className="group relative overflow-hidden"
          >
            <Star className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            {HERO.ctaPrimary}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Button>
          
          <Button variant="secondary" size="lg" className="group relative">
            <span className="flex items-center gap-2">
              Learn More
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>
        </div>
        
        {/* Trust indicators */}
        <p className="text-sm md:text-base text-off-black/60 font-sans flex items-center justify-center gap-2 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
          <span className="w-2 h-2 bg-fresh-green rounded-full animate-pulse"></span>
          {HERO.trustBullets.noSignup}
          <span className="mx-2 text-light-gray">•</span>
          <span className="w-2 h-2 bg-brand-blue rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></span>
          {HERO.trustBullets.free}
        </p>
        
  {/* Removed legacy statistics block per request */}
      </div>
    </section>
  );
};

export default HeroSection;