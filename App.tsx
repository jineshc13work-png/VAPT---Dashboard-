import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ServerInfo from './components/ServerInfo';
import { resumeData } from './data/resume';

const App: React.FC = () => {
  // Mobile check to disable custom cursor on touch devices for better UX
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="bg-cyber-black min-h-screen text-gray-300 selection:bg-cyber-green selection:text-black">
      {!isMobile && <CustomCursor />}
      <Header />
      <main>
        <ServerInfo />
        <Hero data={resumeData.personal} />
        <About data={resumeData.about} />
        <Skills skills={resumeData.skills} />
        <Experience experience={resumeData.experience} />
        <Projects projects={resumeData.projects} />
      </main>
      <Footer data={resumeData} />
    </div>
  );
};

export default App;