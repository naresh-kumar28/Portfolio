import React from 'react';
import { useInView } from '../../hooks/useInView';

/**
 * Lightweight Animate-On-Scroll wrapper using Intersection Observer + Tailwind CSS.
 * Initial state: opacity-0 translate-y-6 -> Revealed: opacity-100 translate-y-0.
 */
export const Reveal = ({
  children,
  delay = 0,
  threshold = 0.15,
  className = '',
  as: Component = 'div',
}) => {
  const [ref, isVisible] = useInView({ threshold, once: true });

  return (
    <Component
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-all duration-700 ease-out will-change-[transform,opacity] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </Component>
  );
};
