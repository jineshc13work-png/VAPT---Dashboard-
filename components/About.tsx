import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Globe, Server } from 'lucide-react';
import { ResumeData } from '../types';

interface AboutProps {
  data: string;
}

const About: React.FC<AboutProps> = ({ data }) => {
  return (
    <section id="about" className="py-24 relative bg-cyber-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-12 gap-12"
        >
          {/* Label Column */}
          <div className="md:col-span-3">
             <div className="sticky top-24">
               <h2 className="text-sm font-mono text-cyber-green mb-2">01 // IDENTITY</h2>
               <div className="h-[1px] w-12 bg-cyber-green mb-4"></div>
               <p className="text-gray-500 text-xs font-mono leading-relaxed">
                 SUBJECT_PROFILE<br/>
                 CLASS: ENGINEER<br/>
                 CLEARANCE: L5
               </p>
             </div>
          </div>

          {/* Content Column */}
          <div className="md:col-span-9">
             <div className="prose prose-invert max-w-none">
                <p className="text-xl md:text-2xl leading-relaxed text-gray-300 font-light">
                  {data}
                </p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
                {[
                  { icon: Cpu, title: "Threat Simulation", desc: "Advanced adversary emulation" },
                  { icon: Server, title: "Infrastructure", desc: "Hardened cloud architecture" },
                  { icon: Globe, title: "Network Security", desc: "Zero-trust implementation" },
                ].map((item, idx) => (
                  <div key={idx} className="p-6 border border-gray-800 bg-gray-900/30 hover:border-cyber-green/50 hover:bg-cyber-green/5 transition-all group">
                    <item.icon className="w-8 h-8 text-gray-600 group-hover:text-cyber-green mb-4 transition-colors" />
                    <h3 className="text-white font-mono text-lg mb-2">{item.title}</h3>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                ))}
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;