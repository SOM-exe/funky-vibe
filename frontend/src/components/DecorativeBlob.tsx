import React from 'react';
import { cn } from '@/lib/utils';

interface DecorativeBlobProps {
  color?: 'yellow' | 'coral' | 'lime' | 'magenta' | 'charcoal';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  animated?: boolean;
  opacity?: number;
}

const colorMap = {
  yellow: 'bg-yellow-funky',
  coral: 'bg-coral-funky',
  lime: 'bg-lime-funky',
  magenta: 'bg-magenta-funky',
  charcoal: 'bg-charcoal',
};

const sizeMap = {
  sm: 'w-24 h-24',
  md: 'w-48 h-48',
  lg: 'w-72 h-72',
  xl: 'w-96 h-96',
};

export function DecorativeBlob({
  color = 'yellow',
  size = 'md',
  className,
  animated = true,
  opacity = 0.6,
}: DecorativeBlobProps) {
  return (
    <div
      className={cn(
        'absolute rounded-full pointer-events-none select-none',
        colorMap[color],
        sizeMap[size],
        animated && 'animate-blob-morph',
        className
      )}
      style={{ opacity, filter: 'blur(40px)' }}
      aria-hidden="true"
    />
  );
}

interface DecorativeStarProps {
  className?: string;
  color?: string;
  size?: number;
}

export function DecorativeStar({ className, color = '#F5C518', size = 24 }: DecorativeStarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <path d="M12 0L14.59 8.41L23 12L14.59 15.59L12 24L9.41 15.59L1 12L9.41 8.41L12 0Z" />
    </svg>
  );
}

export function DecorativeDot({ className, color = '#F5C518', size = 8 }: DecorativeStarProps) {
  return (
    <div
      className={cn('rounded-full pointer-events-none select-none', className)}
      style={{ width: size, height: size, backgroundColor: color }}
      aria-hidden="true"
    />
  );
}

export function DecorativeZigzag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 20"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <polyline
        points="0,10 15,0 30,10 45,0 60,10 75,0 90,10 105,0 120,10"
        stroke="oklch(0.88 0.22 95)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
