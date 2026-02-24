import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Lock, AlertTriangle } from 'lucide-react';
import { ResumeData } from '../types';

interface ProjectsProps {
  projects: ResumeData['projects'];
}

const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  return (
    <section id="projects" className="py-24 bg-cyber-dark border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid md:grid-cols-12 gap-12">
           <div className="md:col-span-3">
             <div className="sticky top-24">
               <h2 className="text-sm font-mono text-cyber-green mb-2">04 // INTEL</h2>
               <div className="h-[1px] w-12 bg-cyber-green mb-4"></div>
               <p className="text-gray-500 text-xs font-mono">
                 OPEN_SOURCE<br/>
                 CLASSIFIED_PROJECTS
               </p>
             </div>
          </div>

          <div className="md:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-gray-900/50 border border-gray-800 p-8 hover:border-cyber-green/50 transition-all duration-300 flex flex-col h-full"
              >
                {/* Decoration Corner */}
                <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity text-cyber-green">
                   <div className="w-2 h-2 border-t border-r border-current"></div>
                </div>

                <div className="flex justify-between items-start mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyber-green/10 text-cyber-green text-[10px] font-mono tracking-wider uppercase rounded-full">
                    {project.category === 'Red Team' ? <AlertTriangle className="w-3 h-3"/> : <Lock className="w-3 h-3"/>}
                    {project.category}
                  </div>
                  <div className="flex gap-4">
                    {project.github && (
                      <a href={project.github} className="text-gray-500 hover:text-white transition-colors">
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.link && (
                      <a href={project.link} className="text-gray-500 hover:text-white transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-xl text-white font-bold mb-3 group-hover:text-cyber-green transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="pt-6 border-t border-gray-800 flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-mono text-gray-500">
                      #{t}
                    </span>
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

export default Projects;