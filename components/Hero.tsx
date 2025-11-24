import React from 'react';
import { ArrowRight, Instagram, Facebook, Phone, Video, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  const socialLinks = [
    { href: "https://www.instagram.com/xeytechinno?igsh=bzNjMXNjd3dycDYw", icon: Instagram, label: "XeyTech Inno" },
    { href: "https://www.facebook.com/sayyid.muhammad.324255", icon: Facebook, label: "Facebook" },
    { href: "https://www.instagram.com/sayyeed1020x?igsh=bTI1eGhybHB5bmpq", icon: Instagram, label: "Personal IG" },
    { href: "https://www.tiktok.com/@xeytech.inno?_r=1&_t=ZS-91dqGvFOyjR", icon: Video, label: "TikTok" },
    { href: "tel:+2348117549811", icon: Phone, label: "Call Me" },
    { href: "mailto:xeytechinno@gmail.com", icon: Mail, label: "Email" }
  ];

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 z-10">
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
      <div className="flex flex-col items-center gap-8 w-full max-w-2xl">
        <a
          href="#contact"
          className="group relative px-8 py-4 bg-slate-100 text-slate-950 font-bold text-lg overflow-hidden rounded-sm transition-transform hover:-translate-y-1 w-full md:w-auto min-w-[200px]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-violet-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <span className="relative flex justify-center items-center gap-2 group-hover:text-white transition-colors">
            Let's Connect <ArrowRight className="w-5 h-5" />
          </span>
        </a>

        {/* Social Icons Grid */}
        <div className="flex flex-wrap justify-center gap-4">
          {socialLinks.map((link, index) => (
            <SocialLink key={index} href={link.href} icon={link.icon} label={link.label} />
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialLink: React.FC<{ href: string; icon: any; label: string }> = ({ href, icon: Icon, label }) => (
  <a
    href={href}
    target={href.startsWith('mailto') || href.startsWith('tel') ? "_self" : "_blank"}
    rel={href.startsWith('mailto') || href.startsWith('tel') ? "" : "noopener noreferrer"}
    aria-label={label}
    className="p-3 md:p-4 rounded-full bg-slate-900/50 border border-slate-800 hover:border-cyan-500 hover:bg-cyan-500/10 hover:text-cyan-400 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)]"
  >
    <Icon className="w-5 h-5" />
  </a>
);

export default Hero;