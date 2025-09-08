import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';
import { NAVBAR } from '@/content/copy';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-brand-border-gray z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Text Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-brand-accent-green font-poppins">
              {NAVBAR.logo}
            </h1>
          </div>
          
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {NAVBAR.links.map(l => (
              <a
                key={l.label}
                href={l.href}
                className="text-brand-primary-text hover:text-brand-accent-green transition-colors font-poppins font-medium"
              >
                {l.label}
              </a>
            ))}
            <Button
              variant="primary"
              size="default"
              className="btn-ripple !py-2 !px-5 shadow-md hover:shadow-lg transition-shadow"
            >
              {NAVBAR.cta}
            </Button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-brand-primary-text hover:text-brand-accent-green transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-brand-border-gray bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {NAVBAR.links.map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  className="block px-3 py-2 text-brand-primary-text hover:text-brand-accent-green transition-colors font-poppins font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {l.label}
                </a>
              ))}
              <div className="px-3 py-2">
                <Button variant="primary" size="default" className="w-full btn-ripple">
                  {NAVBAR.cta}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;