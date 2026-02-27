import React from 'react';
import { DecorativeStar } from './DecorativeBlob';

const items = [
  'Bold Design',
  '✦',
  'Advanced UX',
  '✦',
  'Micro-Interactions',
  '✦',
  'Funky Vibes',
  '✦',
  'Creative Chaos',
  '✦',
  'Electric Colors',
  '✦',
  'Scroll Animations',
  '✦',
  'Zero Boring',
  '✦',
];

export function MarqueeSection() {
  const doubled = [...items, ...items];

  return (
    <div className="relative py-6 bg-yellow-funky overflow-hidden border-y-2 border-charcoal">
      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-display font-extrabold text-xl text-charcoal flex-shrink-0"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
