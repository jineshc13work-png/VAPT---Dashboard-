import React, { useState, useEffect } from 'react';
import { Terminal, Lock, Activity, Layers, Shield, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { id: 'server-info', label: 'DASHBOARD', icon: Activity },
    { id: 'about', label: 'IDENTITY', icon: Terminal },
    { id: 'skills', label: 'CAPABILITIES', icon: Layers },
    { id: 'experience', label: 'OPERATIONS', icon: Activity },
    { id: 'projects', label: 'INTEL', icon: Lock },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled 
            ? 'bg-cyber-black/90 backdrop-blur-xl border-cyber-green/20 py-2 shadow-[0_4px_20px_-10px_rgba(0,255,157,0.1)]' 
            : 'bg-transparent border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 group cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="relative">
              <Shield className="w-8 h-8 text-cyber-green transition-transform group-hover:scale-110 duration-300" />
              <div className="absolute inset-0 bg-cyber-green/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-cyber-green font-mono font-bold text-lg tracking-tighter leading-none group-hover:text-white transition-colors">
                SYS.SEC_CORE
              </span>
              <span className="text-[10px] text-gray-500 font-mono tracking-[0.2em] group-hover:text-cyber-green transition-colors">
                V.2.0.4
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-black/20 backdrop-blur-sm px-2 py-1 rounded-full border border-white/5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="group relative px-4 py-2 rounded-full text-xs font-mono font-medium text-gray-400 hover:text-white transition-all overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <item.icon className="w-3 h-3 opacity-70 group-hover:text-cyber-green transition-colors" />
                  {item.label}
                </span>
                <span className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-full"></span>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-cyber-green group-hover:w-1/2 transition-all duration-300"></span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 bg-cyber-green/5 border border-cyber-green/20 rounded-lg">
              <div className="flex flex-col items-end text-[9px] font-mono text-gray-400 leading-tight">
                <span className="tracking-wider">SYSTEM STATUS</span>
                <span className="text-cyber-green font-bold animate-pulse">ONLINE // ENCRYPTED</span>
              </div>
              <div className="relative w-2 h-2">
                <div className="absolute inset-0 bg-cyber-green rounded-full animate-ping opacity-75"></div>
                <div className="relative w-2 h-2 bg-cyber-green rounded-full shadow-[0_0_10px_#00ff9d]"></div>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden text-gray-300 hover:text-cyber-green transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-cyber-black/95 backdrop-blur-xl pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => scrollToSection(item.id)}
                  className="flex items-center gap-4 p-4 border border-white/5 rounded-lg bg-white/5 hover:bg-cyber-green/10 hover:border-cyber-green/30 transition-all group"
                >
                  <div className="p-2 bg-black rounded-md group-hover:text-cyber-green transition-colors">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-lg text-gray-300 group-hover:text-white group-hover:tracking-wider transition-all">
                    {item.label}
                  </span>
                  <div className="ml-auto w-1.5 h-1.5 bg-cyber-green rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_8px_#00ff9d]"></div>
                </motion.button>
              ))}
            </nav>
            
            <div className="mt-8 p-4 border border-cyber-green/20 rounded-lg bg-cyber-green/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-gray-500">SECURE CONNECTION</span>
                <Lock className="w-3 h-3 text-cyber-green" />
              </div>
              <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyber-green w-full animate-pulse"></div>
              </div>
              <div className="mt-2 text-[10px] font-mono text-cyber-green text-center">
                TLS 1.3 // AES-256-GCM
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;