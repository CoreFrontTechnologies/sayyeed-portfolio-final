import React, { useState } from 'react';
import { Send, Check, Phone, Mail, Instagram, Facebook, Video, AlertCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSent, setIsSent] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message cannot be empty';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Simulate form submission
      setIsSent(true);
      setTimeout(() => {
        setIsSent(false);
        setFormData({ name: '', email: '', message: '' });
      }, 5000);
    }
  };

  const contactDetails = [
    { icon: Phone, text: "+234 811 754 9811", href: "tel:+2348117549811" },
    { icon: Mail, text: "xeytechinno@gmail.com", href: "mailto:xeytechinno@gmail.com" },
    { icon: Instagram, text: "@xeytechinno", href: "https://www.instagram.com/xeytechinno?igsh=bzNjMXNjd3dycDYw" },
    { icon: Facebook, text: "Sayyid Muhammad", href: "https://www.facebook.com/sayyid.muhammad.324255" },
    { icon: Instagram, text: "@sayyeed1020x", href: "https://www.instagram.com/sayyeed1020x?igsh=bTI1eGhybHB5bmpq" },
    { icon: Video, text: "@xeytech.inno", href: "https://www.tiktok.com/@xeytech.inno?_r=1&_t=ZS-91dqGvFOyjR" },
  ];

  return (
    <section id="contact" className="py-32 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="bg-slate-900/30 backdrop-blur-xl border border-slate-800 p-8 md:p-16 relative overflow-hidden rounded-2xl">
          {/* Decorative gradient blob */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid md:grid-cols-5 gap-12">
            
            {/* Contact Info Side */}
            <div className="md:col-span-2 space-y-8">
              <div>
                <h2 className="text-4xl font-bold mb-6">Let's create something <span className="text-cyan-400">extraordinary</span>.</h2>
                <p className="text-slate-400 leading-relaxed">
                  Whether you have a project in mind or just want to connect, I'm always open to discussing new ideas.
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Connect Directly</p>
                {contactDetails.map((item, idx) => (
                  <a 
                    key={idx} 
                    href={item.href}
                    target={item.href.startsWith('mailto') || item.href.startsWith('tel') ? "_self" : "_blank"}
                    rel={item.href.startsWith('mailto') || item.href.startsWith('tel') ? "" : "noopener noreferrer"}
                    className="flex items-center gap-4 text-slate-300 hover:text-cyan-400 transition-colors group"
                  >
                    <div className="p-2 rounded-lg bg-slate-800/50 group-hover:bg-cyan-500/10 transition-colors">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="font-medium break-all">{item.text}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Form Side */}
            <form onSubmit={handleSubmit} className="md:col-span-3 space-y-8 bg-slate-950/50 p-8 rounded-xl border border-slate-800/50">
              <div className="group">
                <label className="block text-sm text-slate-500 mb-2">Name</label>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-slate-900/50 border-b py-3 px-4 text-slate-100 placeholder-slate-600 focus:outline-none focus:bg-slate-900 transition-all rounded-t ${
                      errors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-700 focus:border-cyan-400'
                    }`}
                  />
                  {errors.name && <AlertCircle className="absolute right-3 top-3 w-5 h-5 text-red-500" />}
                </div>
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              <div className="group">
                <label className="block text-sm text-slate-500 mb-2">Email</label>
                <div className="relative">
                  <input
                    type="text"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-slate-900/50 border-b py-3 px-4 text-slate-100 placeholder-slate-600 focus:outline-none focus:bg-slate-900 transition-all rounded-t ${
                      errors.email ? 'border-red-500 focus:border-red-500' : 'border-slate-700 focus:border-cyan-400'
                    }`}
                  />
                  {errors.email && <AlertCircle className="absolute right-3 top-3 w-5 h-5 text-red-500" />}
                </div>
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              <div className="group">
                <label className="block text-sm text-slate-500 mb-2">Message</label>
                <div className="relative">
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full bg-slate-900/50 border-b py-3 px-4 text-slate-100 placeholder-slate-600 focus:outline-none focus:bg-slate-900 transition-all resize-none rounded-t ${
                      errors.message ? 'border-red-500 focus:border-red-500' : 'border-slate-700 focus:border-cyan-400'
                    }`}
                  />
                  {errors.message && <AlertCircle className="absolute right-3 top-3 w-5 h-5 text-red-500" />}
                </div>
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSent}
                className={`w-full group flex items-center justify-center gap-2 px-8 py-4 ${isSent ? 'bg-green-500/20 text-green-400' : 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white hover:opacity-90'} font-bold transition-all duration-300 rounded shadow-lg shadow-cyan-500/20`}
              >
                {isSent ? (
                  <>Message Sent <Check className="w-5 h-5" /></>
                ) : (
                  <>Send Message <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}