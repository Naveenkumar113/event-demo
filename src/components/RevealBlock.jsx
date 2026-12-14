import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function RevealBlock({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const [ref, isVisible] = useScrollReveal();
  const delayClass = delay === 1 ? 'reveal-delay-1' : delay === 2 ? 'reveal-delay-2' : delay === 3 ? 'reveal-delay-3' : '';

  return (
    <Tag
      ref={ref}
      className={`reveal-block ${delayClass} ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
