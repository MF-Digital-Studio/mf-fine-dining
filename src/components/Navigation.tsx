import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="gold-accent tracking-[0.3em] text-sm uppercase cursor-pointer" onClick={() => scrollToSection('hero')}>
            Atelier 29
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('dishes')} className="cursor-pointer text-white/70 hover:text-gold-accent transition-colors text-sm uppercase tracking-wider">
              İmza Yemekler
            </button>
            <button onClick={() => scrollToSection('menu')} className="cursor-pointer text-white/70 hover:text-gold-accent transition-colors text-sm uppercase tracking-wider">
              Menü
            </button>
            <button onClick={() => scrollToSection('chef')} className="cursor-pointer text-white/70 hover:text-gold-accent transition-colors text-sm uppercase tracking-wider">
              Şef
            </button>
            <button onClick={() => scrollToSection('contact')} className="cursor-pointer text-white/70 hover:text-gold-accent transition-colors text-sm uppercase tracking-wider">
              İletişim
            </button>
            <button onClick={() => scrollToSection('reservation')} className="cursor-pointer bg-gold-accent text-black px-6 py-2 tracking-wider uppercase text-xs hover:bg-[#c09d2e] transition-colors">
              Rezervasyon
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="cursor-pointer md:hidden text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              className="md:hidden pt-4 pb-2 space-y-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button onClick={() => scrollToSection('dishes')} className="cursor-pointer block w-full text-left text-white/70 hover:text-gold-accent transition-colors text-sm uppercase tracking-wider">
                İmza Yemekler
              </button>
              <button onClick={() => scrollToSection('menu')} className="cursor-pointer block w-full text-left text-white/70 hover:text-gold-accent transition-colors text-sm uppercase tracking-wider">
                Menü
              </button>
              <button onClick={() => scrollToSection('chef')} className="cursor-pointer block w-full text-left text-white/70 hover:text-gold-accent transition-colors text-sm uppercase tracking-wider">
                Şef
              </button>
              <button onClick={() => scrollToSection('contact')} className="cursor-pointer block w-full text-left text-white/70 hover:text-gold-accent transition-colors text-sm uppercase tracking-wider">
                İletişim
              </button>
              <button onClick={() => scrollToSection('reservation')} className="cursor-pointer bg-gold-accent text-black px-6 py-2 tracking-wider uppercase text-xs hover:bg-[#c09d2e] transition-colors w-full">
                Rezervasyon
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}