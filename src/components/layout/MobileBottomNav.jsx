import React from 'react';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const navItems = [
  { id: 'home', label: 'Home', icon: 'fa-solid fa-house' },
  { id: 'about', label: 'About', icon: 'fa-solid fa-user' },
  { id: 'project', label: 'Projects', icon: 'fa-solid fa-laptop-code' },
  { id: 'achievements', label: 'Awards', icon: 'fa-solid fa-trophy' },
  { id: 'contact', label: 'Contact', icon: 'fa-solid fa-envelope' },
];

export const MobileBottomNav = () => {
  const activeSection = useScrollSpy(['home', 'about', 'project', 'achievements', 'contact'], 120);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed bottom-0 inset-x-0 z-50 md:hidden backdrop-blur-xl bg-white/90 dark:bg-gray-900/90 border-t border-gray-200/70 dark:border-gray-800/70 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.35)]"
    >
      <div className="grid grid-cols-5 h-16 max-w-md mx-auto px-1">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`relative flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#bd69f5]'
                  : 'text-gray-500 dark:text-gray-400 hover:text-[#bd69f5]'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 w-8 h-0.5 rounded-full bg-[#bd69f5]"></span>
              )}
              <span
                className={`flex items-center justify-center w-9 h-7 rounded-xl transition-all ${
                  isActive ? 'bg-[#bd69f5]/15 scale-105' : ''
                }`}
              >
                <i className={`${item.icon} text-sm`}></i>
              </span>
              <span className="leading-none">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
