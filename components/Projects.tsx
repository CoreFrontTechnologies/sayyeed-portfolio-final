import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: "Nebula Dashboard",
    description: "A real-time crypto analytics platform featuring WebGL data visualization and sub-millisecond updates.",
    tags: ["React", "D3.js", "WebGL", "Socket.io"],
    link: "#"
  },
  {
    id: 2,
    title: "Aether Commerce",
    description: "Headless e-commerce solution built for extreme performance and SEO dominance.",
    tags: ["Next.js", "Shopify API", "Redis", "Tailwind"],
    link: "#"
  },
  {
    id: 3,
    title: "Void Chat",
    description: "End-to-end encrypted messaging app with a cyberpunk aesthetic and decentralized storage.",
    tags: ["TypeScript", "IPFS", "Gun.js", "React"],
    link: "#"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">Artifacts</span>
          </h2>
          <p className="text-slate-400 max-w-xl">
            A collection of digital constructs forged in the heat of code.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-slate-900/40 backdrop-blur-md border border-slate-800 p-8 hover:-translate-y-2 hover:border-cyan-500/50 transition-all duration-300 flex flex-col"
            >
              {/* Inner Glow on Hover */}
              <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <a href={project.link} className="text-slate-500 hover:text-cyan-400 transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
                
                <p className="text-slate-400 mb-8 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="relative z-10">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-slate-800/50 text-slate-300 border border-slate-700 group-hover:border-cyan-500/30 group-hover:text-cyan-200 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;