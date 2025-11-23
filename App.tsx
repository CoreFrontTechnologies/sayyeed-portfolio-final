import React from 'react';
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen font-sans">
      {/* Immersive Background Elements */}
      <ParticleBackground />
      <CustomCursor />
      
      {/* Content Layer */}
      <div className="relative z-10 flex flex-col">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Contact />
        </main>
        
        <footer className="py-8 text-center text-slate-600 text-sm relative z-10 bg-slate-950">
          <p>© {new Date().getFullYear()} Sayyed Muhammad. Crafted with React & Tailwind.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;