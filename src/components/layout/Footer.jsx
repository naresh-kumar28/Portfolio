import React from 'react';
import { personalData } from '../../data/personalData';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white/90 dark:bg-gray-900/90 border-t border-gray-200/60 dark:border-gray-800/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-gray-500 dark:text-gray-400">
        <p>© {currentYear} {personalData.name}. All rights reserved.</p>
      </div>
    </footer>
  );
};
