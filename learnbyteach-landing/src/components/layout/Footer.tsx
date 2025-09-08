import React from 'react';
import { Twitter, Linkedin, Heart, Star } from 'lucide-react';
import { FOOTER } from '@/content/copy';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-fresh-green/5 via-white to-brand-blue/5 border-t border-light-gray/30 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
  {/* Decorative elements removed */}
      
      <div className="max-w-6xl mx-auto relative">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Logo and Links */}
          <div className="flex flex-col sm:flex-row items-center gap-8 mb-6 md:mb-0">
            {/* Logo */}
            <div className="text-xl font-bold text-off-black font-sans">
              LearnbyTeach
            </div>
            
            {/* Navigation Links */}
            <div className="flex flex-wrap justify-center items-center gap-6">
              {FOOTER.nav.map(item => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g,'-')}`}
                  className="text-off-black/70 hover:text-fresh-green transition-colors font-sans text-sm hover:scale-105 transform duration-200"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
          
          {/* Social Links and Legal */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="text-off-black/60 hover:text-fresh-green transition-colors p-2 rounded-full hover:bg-fresh-green/10 transform hover:scale-110 duration-200"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a 
                href="#" 
                className="text-off-black/60 hover:text-brand-blue transition-colors p-2 rounded-full hover:bg-brand-blue/10 transform hover:scale-110 duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
            
            {/* Legal Links */}
            <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-off-black/50">
              <span className="font-sans font-medium">{FOOTER.legal.copyright}</span>
              <span className="text-light-gray">•</span>
              <a href="#terms" className="hover:text-fresh-green transition-colors font-sans hover:underline">
                {FOOTER.legal.terms}
              </a>
              <span className="text-light-gray">•</span>
              <a href="#privacy" className="hover:text-fresh-green transition-colors font-sans hover:underline">
                {FOOTER.legal.privacy}
              </a>
            </div>
          </div>
        </div>
        
        {/* Bottom decorative line */}
        <div className="mt-8 pt-6 border-t border-light-gray/20 text-center">
          <p className="text-xs text-off-black/40 font-sans flex items-center justify-center gap-2">
            {FOOTER.tagline.replace('love', '')}
            <Heart className="w-3 h-3 text-fresh-green fill-current" />
            {FOOTER.tagline.split('love')[1]?.trim()}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;