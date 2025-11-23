import React from 'react';
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 z-10">
      {/* Availability Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 backdrop-blur-sm mb-8 animate-float">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
        <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">
          Open to Work
        </span>
      </div>

      {/* Main Heading */}
      <h1 className="font-black text-6xl md:text-8xl lg:text-9xl tracking-tighter mb-6">
        <span className="block text-slate-100">SAYYED</span>
        <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500">
          MUHAMMAD
        </span>
      </h1>

      {/* Subheadline */}
      <p className="text-lg md:text-2xl text-slate-400 max-w-2xl mb-12 font-light leading-relaxed">
        Architecting the <span className="text-cyan-300">digital future</span>. I blend high-performance code with mystical aesthetics to build web experiences that feel like magic.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <a
          href="#projects"
          className="group relative px-8 py-4 bg-slate-100 text-slate-950 font-bold text-lg overflow-hidden rounded-sm transition-transform hover:-translate-y-1"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-violet-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <span className="relative flex items-center gap-2 group-hover:text-white transition-colors">
            View Projects <ArrowRight className="w-5 h-5" />
          </span>
        </a>

        <div className="flex gap-4">
          <SocialLink href="https://github.com" icon={Github} />
          <SocialLink href="https://linkedin.com" icon={Linkedin} />
          <SocialLink href="mailto:sayyed@example.com" icon={Mail} />
        </div>
      </div>
    </section>
  );
};

const SocialLink: React.FC<{ href: string; icon: any }> = ({ href, icon: Icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="p-4 rounded-full bg-slate-900/50 border border-slate-800 hover:border-cyan-500 hover:bg-cyan-500/10 hover:text-cyan-400 transition-all duration-300 hover:scale-110"
  >
    <Icon className="w-5 h-5" />
  </a>
);

export default Hero;