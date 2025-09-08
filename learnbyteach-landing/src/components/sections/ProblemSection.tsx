import React from 'react';
import { Quote } from 'lucide-react';
import { PROBLEM } from '@/content/copy';

const ProblemSection: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-brand-soft-green/10 via-brand-cream/50 to-brand-mint-green/10 py-120 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
  {/* Decorative elements removed */}
      
  {/* Floating decorative icons removed */}
      
      <div className="max-w-4xl mx-auto">
        {/* Quote-style core content */}
        <div className="relative bg-white/80 backdrop-blur-sm border-l-4 border-brand-accent-green rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-xl transition-all duration-300 group">
          <Quote className="absolute top-6 left-6 w-8 h-8 text-brand-accent-green/30 group-hover:text-brand-accent-green/50 transition-colors" />
          
          <blockquote className="relative">
            <p className="text-xl md:text-2xl text-brand-primary-text font-poppins leading-relaxed font-medium pl-8">
              {PROBLEM.para1}
            </p>
            <p className="text-xl md:text-2xl text-brand-primary-text font-poppins leading-relaxed font-medium pl-8 mt-6">
              {PROBLEM.para2}
            </p>
          </blockquote>
          
          {/* Accent removed */}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;