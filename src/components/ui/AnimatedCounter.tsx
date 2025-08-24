'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export default function AnimatedCounter({
  end,
  duration = 2,
  prefix = '',
  suffix = '',
  decimals = 0
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const countRef = useRef(0);
  const animationRef = useRef<number | null>(null);
  
  const formatNumber = (num: number) => {
    return num.toFixed(decimals);
  };

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number | null = null;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressRatio = Math.min(progress / (duration * 1000), 1);
      
      // Easing function for smoother animation
      const easedProgress = progressRatio === 1 
        ? 1 
        : 1 - Math.pow(2, -10 * progressRatio);
      
      const currentCount = Math.min(easedProgress * end, end);
      countRef.current = currentCount;
      setCount(currentCount);
      
      if (progressRatio < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="inline-block">
      {isInView ? `${prefix}${formatNumber(count)}${suffix}` : `${prefix}0${suffix}`}
    </span>
  );
}