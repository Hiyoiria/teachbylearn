import React from 'react';
import { Heart } from 'lucide-react';
import { SOCIAL_PROOF } from '@/content/copy';

const SocialProofSection: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-brand-soft-green/5 via-brand-cream/30 to-brand-mint-green/5 py-120 px-4 sm:px-6 lg:px-8 relative">
  {/* Decorative elements removed */}
      
  {/* Floating decorative icons removed */}
      
      <div className="max-w-5xl mx-auto">
        {/* Section title */}
        <div className="text-center mb-16">
          {/* Badge removed */}
          <h2 className="text-4xl md:text-5xl font-bold text-brand-primary-text font-poppins mb-6 leading-tight">
            {SOCIAL_PROOF.heading}
          </h2>
          
          <div className="w-32 h-2 bg-gradient-to-r from-brand-accent-green via-brand-mint-green to-brand-light-blue mx-auto rounded-full"></div>
        </div>
        
        {/* Main content - SIMPLIFIED */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-brand-border-gray/50 relative overflow-hidden group hover:shadow-xl transition-shadow">
          {/* Background decoration */}
          <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-brand-accent-green/10 to-brand-light-blue/10 rounded-full blur-2xl group-hover:scale-110 transition-transform"></div>
          
          <div className="relative text-center">
            {/* Team credibility statement */}
            <blockquote className="text-xl md:text-2xl lg:text-3xl text-brand-primary-text font-poppins leading-relaxed mb-8">
              {SOCIAL_PROOF.statementLead} 
              <span className="text-brand-accent-green font-semibold"> {SOCIAL_PROOF.statementEmphasis}</span>
            </blockquote>
            
            {/* Simple credibility indicators (optional) */}
            {Array.isArray((SOCIAL_PROOF as any).bullets) && (SOCIAL_PROOF as any).bullets.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-brand-primary-text/70 font-poppins">
                {(SOCIAL_PROOF as any).bullets.map((b: string, i: number) => (
                  <div key={b} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${i===0?'bg-brand-accent-green': i===1?'bg-brand-mint-green':'bg-brand-light-blue'}`}></div>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Bottom decoration removed */}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;