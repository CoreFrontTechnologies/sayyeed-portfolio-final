import React from 'react';
import { Facebook, Instagram, Video, Mail, Phone } from 'lucide-react';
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
        
        <footer className="py-12 bg-slate-950 border-t border-slate-900 relative z-10">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-slate-500 text-sm">
              <p>© {new Date().getFullYear()} Sayyed Muhammad. All rights reserved.</p>
              <p className="mt-1 text-xs text-slate-600">Forged in React & Tailwind.</p>
            </div>
            
            <div className="flex gap-4">
               <FooterLink href="https://www.instagram.com/xeytechinno?igsh=bzNjMXNjd3dycDYw" icon={Instagram} />
               <FooterLink href="https://www.facebook.com/sayyid.muhammad.324255" icon={Facebook} />
               <FooterLink href="https://www.tiktok.com/@xeytech.inno?_r=1&_t=ZS-91dqGvFOyjR" icon={Video} />
               <FooterLink href="tel:+2348117549811" icon={Phone} />
               <FooterLink href="mailto:xeytechinno@gmail.com" icon={Mail} />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

const FooterLink: React.FC<{ href: string; icon: any }> = ({ href, icon: Icon }) => (
  <a 
    href={href} 
    target={href.startsWith('mailto') || href.startsWith('tel') ? "_self" : "_blank"}
    rel={href.startsWith('mailto') || href.startsWith('tel') ? "" : "noopener noreferrer"}
    className="text-slate-600 hover:text-cyan-400 transition-colors"
  >
    <Icon className="w-5 h-5" />
  </a>
);

export default App;