import React from 'react';
import { HOW_IT_WORKS } from '@/content/copy';

const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="bg-white py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
  <h2 className="text-4xl md:text-5xl font-bold text-brand-primary-text font-poppins text-center mb-16">{HOW_IT_WORKS.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {HOW_IT_WORKS.steps.map((s, i) => (
            <div key={s.title} className="rounded-2xl border border-brand-border-gray/60 bg-white/80 p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-sm font-semibold text-brand-accent-green mb-4 tracking-wide">STEP {i+1}</div>
              <h3 className="text-2xl font-bold text-brand-primary-text font-poppins mb-4 leading-snug">{s.title}</h3>
              <p className="text-base md:text-lg text-brand-primary-text/70 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
