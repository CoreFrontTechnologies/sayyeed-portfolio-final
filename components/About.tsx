import React from 'react';
import { Cpu, Globe, Database, Palette } from 'lucide-react';

const skills = [
  { name: 'React', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Tailwind', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Backend' },
  { name: 'GraphQL', category: 'Backend' },
  { name: 'Figma', category: 'Design' },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 relative z-10 bg-slate-950/50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            The <span className="text-violet-500">Alchemist's</span> Lab
          </h2>
          <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
            <p>
              I don't just write code; I cast spells with syntax. My journey began in the command line, fascinated by how text could conjure entire worlds on a screen.
            </p>
            <p>
              Today, I specialize in building high-performance web applications that prioritize user experience without sacrificing visual fidelity. I believe the best interfaces are the ones that feel organic—extensions of the user's own intent.
            </p>
            <div className="flex gap-4 mt-4">
              <Stat label="Years Exp" value="05+" />
              <Stat label="Projects" value="40+" />
              <Stat label="Coffees" value="∞" />
            </div>
          </div>
        </div>

        {/* Skills Matrix */}
        <div className="grid grid-cols-2 gap-4">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="group relative p-6 bg-slate-900/40 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex flex-col gap-3">
                {skill.category === 'Frontend' && <Globe className="text-cyan-400 w-6 h-6" />}
                {skill.category === 'Backend' && <Database className="text-violet-400 w-6 h-6" />}
                {skill.category === 'Design' && <Palette className="text-fuchsia-400 w-6 h-6" />}
                <span className="font-bold text-slate-200">{skill.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div>
    <div className="text-3xl font-black text-slate-100">{value}</div>
    <div className="text-sm text-slate-500 uppercase tracking-wider">{label}</div>
  </div>
);

export default About;