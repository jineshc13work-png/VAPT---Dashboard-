import React from 'react';
import { ResumeData } from '../types';
import { Mail, Github, Linkedin, Award } from 'lucide-react';

interface FooterProps {
  data: ResumeData;
}

const Footer: React.FC<FooterProps> = ({ data }) => {
  return (
    <footer className="bg-cyber-black border-t border-gray-900 pt-24 pb-12 relative overflow-hidden">
      {/* Certifications Strip */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <h3 className="text-sm font-mono text-cyber-green mb-8 text-center uppercase tracking-widest">Credentials Verified</h3>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 grayscale hover:grayscale-0 transition-all duration-500">
          {data.certifications.map((cert, idx) => (
            <div key={idx} className="flex items-center gap-3 group">
              <Award className="w-8 h-8 text-gray-600 group-hover:text-cyber-green transition-colors" />
              <div>
                <div className="text-white font-bold">{cert.name}</div>
                <div className="text-xs text-gray-500 font-mono">{cert.issuer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <div className="w-full max-w-2xl text-center mb-12">
           <h2 className="text-4xl font-bold text-white mb-6">READY TO SECURE YOUR ASSETS?</h2>
           <p className="text-gray-400 mb-8">
             Open for consulting, red team engagements, and security architecture reviews.
             Communications are encrypted.
           </p>
           <a href={`mailto:${data.personal.email}`} className="inline-block px-8 py-4 bg-cyber-green text-black font-bold font-mono hover:bg-white transition-colors">
             INITIATE_CONTACT()
           </a>
        </div>

        <div className="flex gap-8 mb-12">
          <a href={`https://${data.personal.github}`} className="text-gray-500 hover:text-white transition-colors">
            <Github className="w-6 h-6" />
          </a>
          <a href={`https://${data.personal.linkedin}`} className="text-gray-500 hover:text-white transition-colors">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href={`mailto:${data.personal.email}`} className="text-gray-500 hover:text-white transition-colors">
            <Mail className="w-6 h-6" />
          </a>
        </div>

        <div className="text-xs font-mono text-gray-600">
          © {new Date().getFullYear()} {data.personal.name}. SYSTEM.ALL_RIGHTS_RESERVED.
        </div>
      </div>
      
      {/* Decorative Footer Line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-green/50 to-transparent"></div>
    </footer>
  );
};

export default Footer;