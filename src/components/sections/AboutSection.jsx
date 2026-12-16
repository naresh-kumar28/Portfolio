import React from 'react';
import { personalData } from '../../data/personalData';
import { skillsCategories } from '../../data/skillsData';
import { Reveal } from '../ui/Reveal';

export const AboutSection = () => {
  return (
    <div className="space-y-12 md:space-y-16">
      {/* 1. About Me Bio Card */}
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-gray-200/60 dark:border-gray-800/60 rounded-2xl md:rounded-3xl p-6 sm:p-8 lg:p-12 shadow-xl transition-colors duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Text */}
          <Reveal className="space-y-6">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              About <span className="text-[#bd69f5]">Me</span>
            </h2>

            {personalData.bio.map((paragraph, idx) => (
              <p key={idx} className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-4">
              <Reveal delay={100} className="bg-gray-50 dark:bg-gray-800/80 border border-gray-200/70 dark:border-gray-700/70 rounded-2xl p-4 sm:p-6 text-center text-gray-900 dark:text-white shadow-sm">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#bd69f5]">
                  {personalData.stats.projects}
                </h3>
                <p className="font-semibold text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1">
                  Total Projects
                </p>
              </Reveal>

              <Reveal delay={200} className="bg-gray-50 dark:bg-gray-800/80 border border-gray-200/70 dark:border-gray-700/70 rounded-2xl p-4 sm:p-6 text-center text-gray-900 dark:text-white shadow-sm">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#bd69f5]">
                  {personalData.stats.endpoints}
                </h3>
                <p className="font-semibold text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1">
                  REST Endpoints
                </p>
              </Reveal>

              <Reveal delay={300} className="bg-gray-50 dark:bg-gray-800/80 border border-gray-200/70 dark:border-gray-700/70 rounded-2xl p-4 sm:p-6 text-center text-gray-900 dark:text-white shadow-sm">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#bd69f5]">
                  {personalData.stats.models}
                </h3>
                <p className="font-semibold text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1">
                  Database Models
                </p>
              </Reveal>
            </div>
          </Reveal>

          {/* Right Code / Terminal Profile Card */}
          <Reveal delay={150} className="flex justify-center items-center w-full">
            <div className="w-full max-w-lg rounded-2xl overflow-hidden bg-gray-950 border border-gray-800 shadow-2xl ring-1 ring-[#bd69f5]/30">
              {/* Editor Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-gray-900/90 border-b border-gray-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                </div>
                <span className="text-xs font-mono text-gray-400 flex items-center gap-1.5">
                  <i className="fa-solid fa-code text-[#bd69f5]"></i>
                  developer.config.js
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#bd69f5]/15 text-[#bd69f5] border border-[#bd69f5]/30">
                  JS
                </span>
              </div>

              {/* Code Body */}
              <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
                <div className="space-y-1.5 text-gray-300">
                  <p>
                    <span className="text-gray-600 select-none mr-4">01</span>
                    <span className="text-[#bd69f5]">const</span>{' '}
                    <span className="text-sky-400">developer</span>{' '}
                    <span className="text-gray-400">=</span> {'{'}
                  </p>
                  <p>
                    <span className="text-gray-600 select-none mr-4">02</span>
                    <span className="pl-4 text-emerald-400">name</span>:{' '}
                    <span className="text-amber-300">"{personalData.name}"</span>,
                  </p>
                  <p>
                    <span className="text-gray-600 select-none mr-4">03</span>
                    <span className="pl-4 text-emerald-400">role</span>:{' '}
                    <span className="text-amber-300">"{personalData.title}"</span>,
                  </p>
                  <p>
                    <span className="text-gray-600 select-none mr-4">04</span>
                    <span className="pl-4 text-emerald-400">education</span>:{' '}
                    <span className="text-amber-300">"BCA @ VVIT, Purnia (2024–27)"</span>,
                  </p>
                  <p>
                    <span className="text-gray-600 select-none mr-4">05</span>
                    <span className="pl-4 text-emerald-400">experience</span>:{' '}
                    <span className="text-amber-300">"Intern @ CRMS TECH"</span>,
                  </p>
                  <p>
                    <span className="text-gray-600 select-none mr-4">06</span>
                    <span className="pl-4 text-emerald-400">location</span>:{' '}
                    <span className="text-amber-300">"Purnia, Bihar, India"</span>,
                  </p>
                  <p>
                    <span className="text-gray-600 select-none mr-4">07</span>
                    <span className="pl-4 text-emerald-400">coreStack</span>: [
                    <span className="text-amber-300">"React"</span>,{' '}
                    <span className="text-amber-300">"Django"</span>,{' '}
                    <span className="text-amber-300">"PostgreSQL"</span>,{' '}
                    <span className="text-amber-300">"Tailwind"</span>],
                  </p>
                  <p>
                    <span className="text-gray-600 select-none mr-4">08</span>
                    <span className="pl-4 text-emerald-400">openToWork</span>:{' '}
                    <span className="text-[#bd69f5]">true</span>,
                  </p>
                  <p>
                    <span className="text-gray-600 select-none mr-4">09</span>
                    <span className="pl-4 text-emerald-400">buildScalableApps</span>:{' '}
                    <span className="text-sky-400">()</span>{' '}
                    <span className="text-[#bd69f5]">=&gt;</span>{' '}
                    <span className="text-amber-300">"Concept → Production"</span>
                  </p>
                  <p>
                    <span className="text-gray-600 select-none mr-4">10</span>
                    {'}'};
                  </p>
                </div>
              </div>

              {/* Editor Status Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-gray-900/90 border-t border-gray-800 text-[11px] font-mono text-gray-400">
                <span className="flex items-center gap-2 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Available for Projects
                </span>
                <span>{personalData.brandName}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* 2. Technical Skills & Tools Container */}
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-gray-200/60 dark:border-gray-800/60 rounded-2xl md:rounded-3xl p-6 sm:p-8 lg:p-12 shadow-xl transition-colors duration-300">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-[#bd69f5] tracking-tight">
              Technical Skills & Tools
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mt-2 text-base font-medium">
              Technologies, frameworks, and developer tools I work with daily.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-[#bd69f5]/15 text-[#bd69f5] px-4 py-2 rounded-full border border-[#bd69f5]/30 w-fit">
            <i className="fa-solid fa-layer-group"></i> Full Stack Tech Stack
          </span>
        </Reveal>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {skillsCategories.map((cat, idx) => (
            <Reveal key={idx} delay={(idx % 2) * 100} className="flex">
              <div className="w-full bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-7 border border-gray-200/80 dark:border-gray-800 shadow-lg hover:shadow-2xl dark:shadow-gray-950/60 transition-all duration-300 hover:-translate-y-1 group">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#bd69f5]/15 text-[#bd69f5] flex items-center justify-center text-xl group-hover:bg-[#bd69f5] group-hover:text-white transition-colors duration-300">
                  <i className={cat.iconClass}></i>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white">{cat.category}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{cat.subtitle}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800/70 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700/80 px-3.5 py-2 rounded-xl text-sm font-semibold hover:scale-105 transition"
                  >
                    <i className={`${skill.icon} text-base ${skill.color}`}></i> {skill.name}
                  </span>
                ))}
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};
