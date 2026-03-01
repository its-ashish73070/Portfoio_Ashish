import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Futuristic Components
import NeuralBackground from './components/futuristic/NeuralBackground';
import FuturisticHero from './components/futuristic/Hero';
import FuturisticAbout from './components/futuristic/About';
import FuturisticSkills from './components/futuristic/Skills';
import FuturisticVision from './components/futuristic/Vision';
import FuturisticProjects from './components/futuristic/Projects';
import FuturisticContact from './components/futuristic/Contact';

// Professional Components
import ProfessionalHero from './components/professional/Hero';
import ProfessionalAbout from './components/professional/About';
import ProfessionalSkills from './components/professional/Skills';
import ProfessionalProjects from './components/professional/Projects';
import ProfessionalContact from './components/professional/Contact';

// Common Components
import ThemeToggle from './components/common/ThemeToggle';

const App = () => {
  const [theme, setTheme] = useState('futuristic');

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const variants = {
    initial: { opacity: 0, x: theme === 'futuristic' ? 100 : -100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: theme === 'futuristic' ? -100 : 100 }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme === 'futuristic' ? 'bg-[#030303]' : 'bg-white'}`}>
      <ThemeToggle theme={theme} setTheme={setTheme} />

      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={variants}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {theme === 'futuristic' ? (
            <div className="futuristic-layout">
              <NeuralBackground />
              <FuturisticHero />
              <FuturisticAbout />
              <FuturisticSkills />
              <FuturisticVision />
              <FuturisticProjects />
              <FuturisticContact />
            </div>
          ) : (
            <div className="professional-layout">
              <ProfessionalHero />
              <ProfessionalAbout />
              <ProfessionalSkills />
              <ProfessionalProjects />
              <ProfessionalContact />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <footer className={`py-12 border-t border-white/5 text-center ${theme === 'futuristic' ? 'text-gray-500' : 'text-[#64748b]'}`}>
        <p className="font-bold tracking-widest text-xs uppercase">
          © 2026 Ashish Gupta. Built with Passion & Intelligence.
        </p>
      </footer>
    </div>
  );
};

export default App;
