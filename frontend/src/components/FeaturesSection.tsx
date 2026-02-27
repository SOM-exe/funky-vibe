import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import { DecorativeBlob, DecorativeStar, DecorativeZigzag } from './DecorativeBlob';
import { cn } from '@/lib/utils';
import {
  Sparkles,
  Zap,
  Palette,
  MousePointer2,
  Layers,
  Rocket,
} from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'Bold Aesthetics',
    description:
      'We throw out the rulebook and design with pure instinct. Every pixel is intentional, every color choice electric.',
    color: 'yellow',
    accent: 'bg-yellow-funky',
    textAccent: 'text-yellow-funky',
    shadow: 'shadow-funky-yellow',
    delay: 0 as const,
  },
  {
    icon: MousePointer2,
    title: 'Micro-Interactions',
    description:
      'Hover, click, scroll — every interaction is a tiny delight. We obsess over the details that make users smile.',
    color: 'coral',
    accent: 'bg-coral-funky',
    textAccent: 'text-coral-funky',
    shadow: 'shadow-funky-coral',
    delay: 100 as const,
  },
  {
    icon: Zap,
    title: 'Blazing Performance',
    description:
      'Fast as lightning, smooth as butter. Advanced UX means nothing if it lags. We optimize everything.',
    color: 'lime',
    accent: 'bg-lime-funky',
    textAccent: 'text-lime-funky',
    shadow: 'shadow-funky',
    delay: 200 as const,
  },
  {
    icon: Palette,
    title: 'Funky Color Theory',
    description:
      'Electric yellows, neon corals, deep charcoals. Our palettes are scientifically designed to pop and harmonize.',
    color: 'magenta',
    accent: 'bg-magenta-funky',
    textAccent: 'text-magenta-funky',
    shadow: 'shadow-funky',
    delay: 300 as const,
  },
  {
    icon: Layers,
    title: 'Layered Depth',
    description:
      'Blobs, gradients, textures, and shadows create a rich visual hierarchy that guides the eye naturally.',
    color: 'yellow',
    accent: 'bg-yellow-funky',
    textAccent: 'text-yellow-funky',
    shadow: 'shadow-funky-yellow',
    delay: 400 as const,
  },
  {
    icon: Rocket,
    title: 'Launch Ready',
    description:
      'From concept to deployment in record time. Our process is as funky as our designs — fast, iterative, fearless.',
    color: 'coral',
    accent: 'bg-coral-funky',
    textAccent: 'text-coral-funky',
    shadow: 'shadow-funky-coral',
    delay: 500 as const,
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative py-32 bg-background overflow-hidden"
    >
      {/* Decorative blobs */}
      <DecorativeBlob
        color="yellow"
        size="lg"
        className="-top-16 -right-16"
        opacity={0.08}
      />
      <DecorativeBlob
        color="coral"
        size="md"
        className="bottom-0 -left-12"
        opacity={0.08}
      />

      {/* Decorative stars */}
      <DecorativeStar
        className="absolute top-16 left-12 opacity-30"
        color="#F5C518"
        size={16}
      />
      <DecorativeStar
        className="absolute bottom-24 right-20 opacity-25 animate-float-slow"
        color="#E8553E"
        size={12}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <AnimatedSection className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-funky/10 border border-yellow-funky/30 text-yellow-funky text-sm font-mono-custom mb-6">
            ✦ What We Do
          </div>
          <h2 className="font-display font-extrabold text-5xl md:text-7xl text-foreground leading-tight mb-6">
            Features That{' '}
            <span className="text-coral-funky">Slap</span>
          </h2>
          <DecorativeZigzag className="w-32 mx-auto mb-6" />
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            We don't do boring. Every feature is crafted with obsessive attention
            to detail and a healthy dose of creative chaos.
          </p>
        </AnimatedSection>

        {/* Feature cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <AnimatedSection
                key={feature.title}
                delay={feature.delay}
                className="card-funky"
              >
                <div
                  className={cn(
                    'relative p-8 rounded-3xl border-2 border-charcoal bg-card overflow-hidden group cursor-default',
                    'hover:border-yellow-funky transition-all duration-300',
                    feature.shadow
                  )}
                >
                  {/* Background accent */}
                  <div
                    className={cn(
                      'absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500',
                      feature.accent
                    )}
                    style={{ transform: 'translate(30%, -30%)' }}
                    aria-hidden="true"
                  />

                  {/* Icon */}
                  <div
                    className={cn(
                      'inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6 border-2 border-charcoal',
                      feature.accent
                    )}
                  >
                    <Icon size={24} className="text-charcoal" strokeWidth={2.5} />
                  </div>

                  {/* Content */}
                  <h3 className="font-display font-bold text-xl text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="font-body text-muted-foreground leading-relaxed text-sm">
                    {feature.description}
                  </p>

                  {/* Hover arrow */}
                  <div
                    className={cn(
                      'mt-6 flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1',
                      feature.textAccent
                    )}
                  >
                    <span>Learn more</span>
                    <span>→</span>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
