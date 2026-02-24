import React from 'react';
import { motion } from 'framer-motion';
import { ResumeData } from '../types';

interface SkillsProps {
  skills: ResumeData['skills'];
}

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  return (
    <section id="skills" className="py-24 bg-cyber-dark relative border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12">
          
          <div className="md:col-span-3">
             <div className="sticky top-24">
               <h2 className="text-sm font-mono text-cyber-green mb-2">02 // CAPABILITIES</h2>
               <div className="h-[1px] w-12 bg-cyber-green mb-4"></div>
               <p className="text-gray-500 text-xs font-mono">
                 TOOLSET_ANALYSIS<br/>
                 STATUS: OPTIMIZED
               </p>
             </div>
          </div>

          <div className="md:col-span-9 grid gap-12">
            {skills.map((category, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative"
              >
                <h3 className="text-xl text-white font-bold mb-6 flex items-center gap-3">
                  <span className="w-2 h-2 bg-cyber-green rounded-sm"></span>
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, sIdx) => (
                    <div 
                      key={sIdx}
                      className="group relative px-4 py-2 bg-gray-900 border border-gray-800 hover:border-cyber-green transition-colors cursor-default"
                    >
                      <span className="text-sm font-mono text-gray-400 group-hover:text-cyber-green transition-colors relative z-10">
                        {skill}
                      </span>
                      {/* Scan effect on hover */}
                      <div className="absolute inset-0 bg-cyber-green/10 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;