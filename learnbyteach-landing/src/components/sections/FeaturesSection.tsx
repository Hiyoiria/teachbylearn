import React from 'react';
import { MessageCircle, Shield, BookOpen } from 'lucide-react';
import Card from '../ui/Card';
import { FEATURES, FEATURES_META } from '@/content/copy';

interface FeatureProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  icon: React.ReactNode;
  gradient: string;
  accentColor: string;
}

const FeatureCard: React.FC<FeatureProps> = ({ 
  title, 
  description, 
  imageSrc, 
  imageAlt,
  icon,
  gradient,
  accentColor
}) => {

  return (
    <div className="group w-full max-w-4xl mx-auto mb-12">
      <Card className="relative transform transition-all duration-300 hover:scale-[1.01] hover:shadow-xl overflow-hidden">
        {/* Background gradient decoration */}
        <div className={`absolute top-0 right-0 w-32 h-32 ${gradient} rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity`}></div>
        
        {/* Main content container - VERTICAL layout */}
        <div className="relative p-8 md:p-12">
          {/* Feature header with icon */}
          <div className="flex items-start gap-6 mb-8">
            <div className={`w-16 h-16 ${accentColor} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform flex-shrink-0`}>
              {icon}
            </div>
            <div className="flex-1">
              <h3 className="text-2xl md:text-3xl font-bold text-brand-primary-text font-poppins leading-tight mb-4">
                {title}
              </h3>
              <p className="text-lg md:text-xl text-brand-primary-text/80 font-poppins leading-relaxed">
                {description}
              </p>
            </div>
          </div>
          
          {/* Feature Image - BELOW the text (removed sparkle overlay) */}
          <div className="mb-8 relative overflow-hidden rounded-2xl group-hover:scale-[1.02] transition-transform">
            <img 
              src={imageSrc} 
              alt={imageAlt}
              className="w-full h-64 md:h-80 object-cover"
            />
          </div>
          {/* Q&A removed per request */}
        </div>
      </Card>
    </div>
  );
};

const FeaturesSection: React.FC = () => {
  const featureIconConfig = [
    { icon: <MessageCircle className="w-8 h-8 text-white" />, gradient: "bg-gradient-to-br from-brand-accent-green to-brand-mint-green", accentColor: "bg-brand-accent-green/100", imageSrc: "/images/feature_conversation.png" },
    { icon: <Shield className="w-8 h-8 text-white" />, gradient: "bg-gradient-to-br from-brand-mint-green to-brand-light-blue", accentColor: "bg-brand-mint-green/100", imageSrc: "/images/feature_guidance.png" },
    { icon: <BookOpen className="w-8 h-8 text-white" />, gradient: "bg-gradient-to-br from-brand-light-blue to-brand-soft-green", accentColor: "bg-brand-light-blue/100", imageSrc: "/images/feature_organization.png" }
  ];

  return (
    <section className="bg-gradient-to-b from-brand-primary-bg via-brand-cream/20 to-brand-soft-green/10 py-120 px-4 sm:px-6 lg:px-8 relative" id="how-it-works">
  {/* Decorative background elements removed */}
      
  {/* Decorative floating icons removed to simplify background */}
      
      <div className="max-w-6xl mx-auto relative">
        {/* Section title */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-primary-text font-poppins mb-6 leading-tight">
            {FEATURES_META.sectionTitle}
          </h2>
          <div className="w-32 h-2 bg-gradient-to-r from-brand-accent-green via-brand-mint-green to-brand-light-blue mx-auto rounded-full"></div>
        </div>
        
        {/* Features in VERTICAL layout - each completely independent */}
        <div className="space-y-8">
          {FEATURES.map((feature, index) => (
            <FeatureCard
              key={`feature-${index}`}
              title={feature.title}
              description={feature.description}
              imageSrc={featureIconConfig[index].imageSrc}
              imageAlt={feature.imageAlt}
              icon={featureIconConfig[index].icon}
              gradient={featureIconConfig[index].gradient}
              accentColor={featureIconConfig[index].accentColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;