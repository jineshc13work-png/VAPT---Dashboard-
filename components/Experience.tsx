import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { ResumeData } from '../types';

interface ExperienceProps {
  experience: ResumeData['experience'];
}

const Experience: React.FC<ExperienceProps> = ({ experience }) => {
  return (
    <section id="experience" className="py-24 bg-cyber-black relative">
       {/* Background vertical line */}
       <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gray-800 to-transparent hidden md:block"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
            <h2 className="text-sm font-mono text-cyber-green mb-2">03 // FIELD OPERATIONS</h2>
            <h3 className="text-3xl text-white font-bold">PROFESSIONAL TIMELINE</h3>
        </div>

        <div className="space-y-16">
          {experience.map((job, idx) => (
            <motion.div 
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`relative grid md:grid-cols-2 gap-8 md:gap-16 ${idx % 2 === 1 ? 'md:text-right' : ''}`}
            >
              {/* Center Dot */}
              <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 bg-cyber-black border-2 border-cyber-green rounded-full -translate-x-[5px] md:-translate-x-1/2 z-10 hidden md:block"></div>

              {/* Left Side (Even Index) or Right Side (Odd Index) logic via CSS classes */}
              <div className={`${idx % 2 === 1 ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1'} relative pl-8 md:pl-0`}>
                <div className={`flex flex-col ${idx % 2 === 1 ? 'md:items-start' : 'md:items-end'} mb-2`}>
                  <h4 className="text-2xl text-white font-bold">{job.role}</h4>
                  <div className="text-cyber-green font-mono text-sm mb-4">{job.company}</div>
                  <div className="flex items-center gap-4 text-xs text-gray-500 font-mono mb-6">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/> {job.period}</span>
                  </div>
                </div>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {job.description}
                </p>

                <ul className={`space-y-2 text-sm text-gray-500 mb-6 ${idx % 2 === 1 ? 'md:items-start' : 'md:items-end'} flex flex-col`}>
                  {job.achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-2">
                       <span className="text-cyber-green mt-1">›</span> {ach}
                    </li>
                  ))}
                </ul>

                <div className={`flex flex-wrap gap-2 ${idx % 2 === 1 ? 'md:justify-start' : 'md:justify-end'}`}>
                  {job.tech.map((t, i) => (
                    <span key={i} className="text-[10px] font-mono px-2 py-1 border border-gray-800 text-gray-400 rounded-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

               {/* Empty column for spacing on the other side */}
               <div className={`${idx % 2 === 1 ? 'md:col-start-1 md:row-start-1' : 'md:col-start-2'}`}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;