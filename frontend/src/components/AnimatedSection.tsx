import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'reveal' | 'reveal-left' | 'reveal-right';
  delay?: 0 | 100 | 200 | 300 | 400 | 500;
  as?: React.ElementType;
}

export function AnimatedSection({
  children,
  className,
  animation = 'reveal',
  delay = 0,
  as: Tag = 'div',
}: AnimatedSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('visible');
          observer.unobserve(element);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const delayClass = delay > 0 ? `delay-${delay}` : '';

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={cn(animation, delayClass, className)}
    >
      {children}
    </Tag>
  );
}
