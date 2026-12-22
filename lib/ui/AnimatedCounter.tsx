import { useCounterAnimation } from '@/lib/hooks/useCounterAnimation';
import React from 'react';

interface AnimatedCounterProps {
  value: string; // e.g., "98%", "70%", "3x"
  duration?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value, duration = 2000 }) => {
  // Extract numeric value and suffix
  const numericValue = Number(value.replace(/[^\d.-]/g, ''));
  const suffix = value.replace(/[\d,.-]/g, '');

  const { count, ref } = useCounterAnimation(numericValue, duration);

  return (
    <span ref={ref} className="inline-block">
      {new Intl.NumberFormat('en-IN').format(count)}
      {suffix}
    </span>
  );
};
