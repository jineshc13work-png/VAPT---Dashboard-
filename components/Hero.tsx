import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Download, Terminal } from 'lucide-react';
import { ResumeData } from '../types';

interface HeroProps {
  data: ResumeData['personal'];
}

const Hero: React.FC<HeroProps> = ({ data }) => {
  const [text, setText] = useState('');
  const fullText = `> INITIALIZING SECURE CONNECTION...\n> VERIFYING IDENTITY...\n> ACCESS GRANTED.\n> WELCOME, OPERATOR.`;
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, [fullText]);

  return (
    <section className="min-h-screen flex flex-col justify-center relative pt-20 overflow-hidden">
      {/* Background Grids */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(10,10,10,1)_2px,transparent_2px),linear-gradient(90deg,rgba(10,10,10,1)_2px,transparent_2px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full z-10">
        <div className="font-mono text-xs sm:text-sm text-cyber-green/70 mb-6 h-24 whitespace-pre-wrap">
          {text}
          <span className="animate-pulse">_</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-4 glitch-wrapper relative inline-block">
            <span className="relative z-10 mix-blend-overlay">{data.name}</span>
            <span className="absolute top-0 left-0 -z-10 text-cyber-green/20 blur-[2px]">{data.name}</span>
          </h1>
          
          <h2 className="text-xl md:text-3xl font-mono text-gray-400 mb-8 flex items-center gap-3">
            <span className="text-cyber-green">./</span>
            {data.title}
          </h2>

          <p className="max-w-2xl text-gray-400 leading-relaxed mb-10 text-lg border-l-2 border-cyber-green/30 pl-6">
            {data.tagline}
          </p>

          <div className="flex flex-wrap gap-4">
            <a href={`mailto:${data.email}`} className="group relative px-8 py-4 bg-cyber-green/10 border border-cyber-green text-cyber-green font-mono text-sm font-bold uppercase tracking-wider overflow-hidden hover:bg-cyber-green hover:text-black transition-all duration-300">
              <span className="relative z-10 flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                Establish Comms
              </span>
              <div className="absolute inset-0 bg-cyber-green transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out z-0"></div>
            </a>
            
            <button className="group px-8 py-4 bg-transparent border border-gray-700 text-gray-300 font-mono text-sm font-bold uppercase tracking-wider hover:border-gray-500 hover:text-white transition-all flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download Resume
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 right-10 hidden md:block">
         <div className="animate-spin-slow w-32 h-32 border border-dashed border-gray-800 rounded-full flex items-center justify-center">
            <div className="w-24 h-24 border border-gray-800 rounded-full"></div>
         </div>
      </div>
    </section>
  );
};

export default Hero;