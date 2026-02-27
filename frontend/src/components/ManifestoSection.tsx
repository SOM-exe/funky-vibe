import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import { DecorativeBlob } from './DecorativeBlob';
import { cn } from '@/lib/utils';

const manifestoPoints = [
  {
    number: '01',
    title: 'Boring is a choice.',
    body: 'Every design decision is a choice. We choose bold. We choose vibrant. We choose memorable over safe.',
    color: 'text-yellow-funky',
  },
  {
    number: '02',
    title: 'UX is emotion.',
    body: 'User experience isn\'t just about usability — it\'s about how people feel when they interact with your product.',
    color: 'text-coral-funky',
  },
  {
    number: '03',
    title: 'Details are everything.',
    body: 'The micro-interaction nobody notices consciously is the one that makes them trust you subconsciously.',
    color: 'text-lime-funky',
  },
  {
    number: '04',
    title: 'Break the grid. Intentionally.',
    body: 'Rules exist to be understood, then broken with purpose. Asymmetry creates tension. Tension creates interest.',
    color: 'text-magenta-funky',
  },
];

export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="relative py-32 bg-background overflow-hidden"
    >
      <DecorativeBlob
        color="coral"
        size="xl"
        className="-top-24 -left-24"
        opacity={0.07}
      />
      <DecorativeBlob
        color="yellow"
        size="lg"
        className="bottom-0 right-0"
        opacity={0.07}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coral-funky/10 border border-coral-funky/30 text-coral-funky text-sm font-mono-custom mb-6">
            ✦ Our Manifesto
          </div>
          <h2 className="font-display font-extrabold text-5xl md:text-7xl text-foreground leading-tight">
            We Believe In{' '}
            <span className="text-yellow-funky">Funk</span>
          </h2>
        </AnimatedSection>

        {/* Manifesto points */}
        <div className="space-y-6">
          {manifestoPoints.map((point, i) => (
            <AnimatedSection
              key={point.number}
              delay={[0, 100, 200, 300][i] as 0 | 100 | 200 | 300}
              className="card-funky"
            >
              <div
                className={cn(
                  'group flex flex-col md:flex-row items-start md:items-center gap-6 p-8 rounded-3xl border-2 border-border bg-card',
                  'hover:border-yellow-funky hover:shadow-funky-yellow transition-all duration-300'
                )}
              >
                <span
                  className={cn(
                    'font-mono-custom font-bold text-5xl md:text-6xl leading-none flex-shrink-0 opacity-30 group-hover:opacity-100 transition-opacity duration-300',
                    point.color
                  )}
                >
                  {point.number}
                </span>
                <div className="flex-1">
                  <h3
                    className={cn(
                      'font-display font-extrabold text-2xl md:text-3xl mb-3 transition-colors duration-300',
                      'text-foreground group-hover:' + point.color.replace('text-', 'text-')
                    )}
                  >
                    {point.title}
                  </h3>
                  <p className="font-body text-muted-foreground text-lg leading-relaxed max-w-2xl">
                    {point.body}
                  </p>
                </div>
                <div
                  className={cn(
                    'flex-shrink-0 w-10 h-10 rounded-full border-2 border-current flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0',
                    point.color
                  )}
                >
                  <span className="text-lg">→</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
