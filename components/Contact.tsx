import React, { useState } from 'react';
import { Send, Check } from 'lucide-react';

const Contact: React.FC = () => {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <section id="contact" className="py-32 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="bg-slate-900/30 backdrop-blur-xl border border-slate-800 p-8 md:p-16 relative overflow-hidden">
          {/* Decorative gradient blob */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">Let's create something <span className="text-cyan-400">extraordinary</span>.</h2>
              <p className="text-slate-400 mb-8">
                Whether you have a question or just want to say hi, my inbox is always open. I'll try my best to get back to you!
              </p>
              <div className="text-slate-300">
                <p className="mb-2">Based in</p>
                <p className="font-semibold text-lg">Digital Space, Worldwide</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="group">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full bg-transparent border-b border-slate-700 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
              <div className="group">
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  className="w-full bg-transparent border-b border-slate-700 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
              <div className="group">
                <textarea
                  rows={4}
                  required
                  placeholder="Your Message"
                  className="w-full bg-transparent border-b border-slate-700 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSent}
                className={`group flex items-center gap-2 px-8 py-3 ${isSent ? 'bg-green-500/20 text-green-400' : 'bg-slate-100 text-slate-950 hover:bg-cyan-400'} font-bold transition-all duration-300`}
              >
                {isSent ? (
                  <>Sent <Check className="w-4 h-4" /></>
                ) : (
                  <>Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;