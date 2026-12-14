import React, { useState } from 'react';
import { personalData } from '../../data/personalData';
import { Reveal } from '../ui/Reveal';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    message: '',
    website: '' // honeypot
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.website) {
      // Honeypot triggered
      return;
    }
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in your name, email, and message!");
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', contact: '', message: '', website: '' });
    }, 5000);
  };

  const sendWhatsAppDirect = () => {
    if (!formData.name || !formData.message) {
      alert("Please fill in your name and message first!");
      return;
    }

    const text = `Hello 👋%0AName: ${encodeURIComponent(formData.name)}%0AEmail: ${encodeURIComponent(formData.email)}%0AMobile: ${encodeURIComponent(formData.contact)}%0AMessage: ${encodeURIComponent(formData.message)}`;
    window.open(`https://wa.me/${personalData.contact.whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-gray-200/60 dark:border-gray-800/60 rounded-2xl md:rounded-3xl p-6 sm:p-8 lg:p-12 shadow-xl transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        
        {/* Left Info Column */}
        <Reveal className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-[#bd69f5]/10 text-[#bd69f5] px-3.5 py-1.5 rounded-full border border-[#bd69f5]/25 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Open for Freelance & Full-Time
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Let’s <span className="text-[#bd69f5]">Talk</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed mt-3">
              Got a project, an idea, or a role in mind? Drop a message and I’ll get back to you quickly.
            </p>
          </div>

          {/* Direct Contact Details */}
          <div className="space-y-3 pt-1">
            <a
              href={`mailto:${personalData.contact.email}`}
              className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/70 hover:border-[#bd69f5]/50 transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-[#bd69f5]/10 text-[#bd69f5] flex items-center justify-center text-lg shrink-0 group-hover:bg-[#bd69f5] group-hover:text-white transition-colors">
                <i className="fa-solid fa-envelope"></i>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Email
                </p>
                <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                  {personalData.contact.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${personalData.contact.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/70 hover:border-[#bd69f5]/50 transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-[#bd69f5]/10 text-[#bd69f5] flex items-center justify-center text-lg shrink-0 group-hover:bg-[#bd69f5] group-hover:text-white transition-colors">
                <i className="fa-solid fa-phone"></i>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Phone / WhatsApp
                </p>
                <p className="text-sm font-bold text-gray-900 dark:text-white">
                  {personalData.contact.phone}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700/70">
              <div className="w-11 h-11 rounded-xl bg-[#bd69f5]/10 text-[#bd69f5] flex items-center justify-center text-lg shrink-0">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Availability
                </p>
                <p className="text-sm font-bold text-gray-900 dark:text-white">
                  {personalData.contact.location}
                </p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 pt-1">
            <a
              href={personalData.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 text-gray-600 dark:text-gray-300 hover:text-[#bd69f5] hover:border-[#bd69f5] transition-all"
            >
              <i className="fa-brands fa-linkedin text-base"></i>
            </a>
            <a
              href={personalData.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 text-gray-600 dark:text-gray-300 hover:text-[#bd69f5] hover:border-[#bd69f5] transition-all"
            >
              <i className="fa-brands fa-github text-base"></i>
            </a>
            <a
              href={personalData.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 text-gray-600 dark:text-gray-300 hover:text-[#bd69f5] hover:border-[#bd69f5] transition-all"
            >
              <i className="fa-brands fa-instagram text-base"></i>
            </a>
          </div>
        </Reveal>

        {/* Right Form Column */}
        <Reveal delay={150} className="lg:col-span-7 bg-gray-50/90 dark:bg-gray-800/40 rounded-2xl md:rounded-3xl p-6 sm:p-8 border border-gray-200/80 dark:border-gray-800 shadow-sm">
          
          {submitted ? (
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 text-center space-y-4 border border-gray-200/70 dark:border-gray-800 shadow-sm animate-fadeIn">
              <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-2xl mx-auto">
                <i className="fa-solid fa-check"></i>
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white">Message Sent!</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Thanks for reaching out. I will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot field */}
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                style={{ display: 'none' }}
                tabIndex="-1"
                autoComplete="off"
              />

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-2">
                  Your Name <span className="text-[#bd69f5]">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#bd69f5] focus:ring-2 focus:ring-[#bd69f5]/20 transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-2">
                    Email Address <span className="text-[#bd69f5]">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#bd69f5] focus:ring-2 focus:ring-[#bd69f5]/20 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-2">
                    Mobile Number
                  </label>
                  <input
                    type="text"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#bd69f5] focus:ring-2 focus:ring-[#bd69f5]/20 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-2">
                  Project Details <span className="text-[#bd69f5]">*</span>
                </label>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your project, timeline, or requirements..."
                  className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#bd69f5] focus:ring-2 focus:ring-[#bd69f5]/20 transition resize-none"
                ></textarea>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#bd69f5] hover:bg-[#a855d8] text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <i className="fa-solid fa-paper-plane"></i>
                  <span>Send Message</span>
                </button>

                <button
                  type="button"
                  onClick={sendWhatsAppDirect}
                  className="flex items-center justify-center gap-2 border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 py-3.5 px-5 rounded-xl font-bold text-sm transition-all cursor-pointer"
                >
                  <i className="fa-brands fa-whatsapp text-base"></i>
                  <span>WhatsApp</span>
                </button>
              </div>
            </form>
          )}

        </Reveal>
      </div>
    </div>
  );
};
