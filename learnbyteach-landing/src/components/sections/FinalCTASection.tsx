import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import { FINAL_CTA } from '@/content/copy';

const FinalCTASection: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-fresh-green/5 via-white to-brand-blue/5 py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative elements removed */}
      
      <div className="max-w-3xl mx-auto text-center relative">
        <h2 className="text-4xl sm:text-5xl font-bold text-off-black font-sans mb-6 leading-tight">
          {FINAL_CTA.title}
        </h2>
        <p className="text-lg md:text-xl text-off-black/70 font-sans mb-10 leading-relaxed">
          {FINAL_CTA.subtitle}
        </p>
        <Button 
          variant="primary" 
          size="lg" 
          className="group relative overflow-hidden shadow-md hover:shadow-lg"
        >
          <span className="relative z-10 flex items-center gap-3 text-lg font-semibold">
            {FINAL_CTA.primaryCta}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </span>
        </Button>
      </div>
    </section>
  );
};

export default FinalCTASection;