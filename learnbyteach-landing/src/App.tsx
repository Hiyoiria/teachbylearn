import React from 'react';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import HowItWorksSection from './components/sections/HowItWorksSection';
import ScientificEvidenceSection from './components/sections/ScientificEvidenceSection';
import FeaturesSection from './components/sections/FeaturesSection';
import SocialProofSection from './components/sections/SocialProofSection';
import FinalCTASection from './components/sections/FinalCTASection';
import Footer from './components/layout/Footer';
import { usePageAnimations } from './hooks/useAnimations';
import './App.css';

function App() {
  // Initialize all page-wide animations
  usePageAnimations(true);
  
  return (
    <div className="App font-sans text-off-black relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 right-10 w-32 h-32 bg-fresh-green/5 rounded-full blur-3xl animate-gentle-float"></div>
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-brand-blue/5 rounded-full blur-2xl animate-bounce-gentle"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-light-yellow/10 rounded-full blur-xl animate-float"></div>
      </div>
      
      <Navbar />
      <main className="relative z-10">
        <div className="animate-on-scroll">
          <HeroSection />
        </div>
        <div className="animate-on-scroll">
          <HowItWorksSection />
        </div>
        <div className="animate-on-scroll">
          <ScientificEvidenceSection />
        </div>
        <div className="animate-on-scroll">
          <FeaturesSection />
        </div>
        <div className="animate-on-scroll">
          <SocialProofSection />
        </div>
        <div className="animate-on-scroll">
          <FinalCTASection />
        </div>
      </main>
      <div className="animate-on-scroll">
        <Footer />
      </div>
    </div>
  );
}

export default App;