import React, { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div className="min-h-screen bg-darkBg text-textGray w-full select-none" style={{ overflowX: 'clip' }}>
        <CustomCursor />
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
      </div>
    </>
  );
}

export default App;
