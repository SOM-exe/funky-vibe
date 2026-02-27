import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import { DecorativeBlob, DecorativeStar, DecorativeZigzag } from './DecorativeBlob';
import { cn } from '@/lib/utils';
import { Heart, Star, Flame } from 'lucide-react';

const values = [
  {
    icon: Flame,
    title: 'Fearless',
    desc: 'We take creative risks that others shy away from.',
    color: 'text-coral-funky',
    bg: 'bg-coral-funky/10',
  },
  {
    icon: Star,
    title: 'Obsessive',
    desc: 'Details matter. We sweat the small stuff so you don\'t have to.',
    color: 'text-yellow-funky',
    bg: 'bg-yellow-funky/10',
  },
  {
    icon: Heart,
    title: 'Passionate',
    desc: 'Every project gets our full heart, soul, and creative energy.',
    color: 'text-magenta-funky',
    bg: 'bg-magenta-funky/10',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-32 bg-charcoal overflow-hidden clip-diagonal-reverse"
    >
      {/* Decorative blobs */}
      <DecorativeBlob
        color="magenta"
        size="xl"
        className="-top-20 -right-20"
        opacity={0.12}
      />
      <DecorativeBlob
        color="lime"
        size="lg"
        className="bottom-0 left-0"
        opacity={0.1}
      />

      {/* Floating stars */}
      <DecorativeStar
        className="absolute top-20 left-1/3 opacity-40 animate-float"
        color="#F5C518"
        size={22}
      />
      <DecorativeStar
        className="absolute bottom-32 right-1/4 opacity-30 animate-float-slow"
        color="#E8553E"
        size={16}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <AnimatedSection animation="reveal-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-funky/15 border border-yellow-funky/30 text-yellow-funky text-sm font-mono-custom mb-8">
              ✦ Our Story
            </div>

            <h2 className="font-display font-extrabold text-5xl md:text-6xl text-white leading-tight mb-8">
              Born From{' '}
              <span className="text-yellow-funky">Creative</span>{' '}
              <span className="text-coral-funky">Chaos</span>
            </h2>

            <DecorativeZigzag className="w-28 mb-8" />

            <div className="space-y-5 font-body text-white/70 text-lg leading-relaxed">
              <p>
                We started with a simple belief: the web is too boring. Too many
                websites look the same — safe, predictable, forgettable. We decided
                to change that.
              </p>
              <p>
                FunkyVibe was born in a late-night creative session fueled by
                too much coffee and a shared obsession with design that{' '}
                <span className="text-yellow-funky font-semibold">actually makes people feel something</span>.
              </p>
              <p>
                We blend advanced UX principles with bold visual expression to
                create digital experiences that are as functional as they are
                unforgettable.
              </p>
            </div>

            <div className="mt-10">
              <button
                onClick={() => {
                  const el = document.getElementById('manifesto');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={cn(
                  'btn-funky px-7 py-3.5 font-display font-bold text-base rounded-2xl',
                  'bg-yellow-funky text-charcoal border-2 border-yellow-funky/80 shadow-funky-yellow',
                  'hover:shadow-none focus:outline-none focus:ring-4 focus:ring-yellow-funky/40'
                )}
              >
                Read Our Manifesto ✦
              </button>
            </div>
          </AnimatedSection>

          {/* Right: Values cards (asymmetric layout) */}
          <AnimatedSection animation="reveal-right" className="relative">
            {/* Offset decorative element */}
            <div
              className="absolute -top-8 -right-8 w-48 h-48 border-2 border-dashed border-yellow-funky/20 rounded-full animate-spin-slow"
              aria-hidden="true"
            />

            <div className="space-y-4 relative">
              {values.map((val, i) => {
                const Icon = val.icon;
                return (
                  <AnimatedSection
                    key={val.title}
                    delay={[0, 200, 400][i] as 0 | 200 | 400}
                    className={cn(
                      'card-funky',
                      i === 1 && 'ml-8',
                      i === 2 && 'ml-4'
                    )}
                  >
                    <div className="flex items-start gap-5 p-6 rounded-2xl bg-charcoal-light border border-white/10 hover:border-yellow-funky/40 transition-all duration-300 group">
                      <div
                        className={cn(
                          'flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center',
                          val.bg
                        )}
                      >
                        <Icon size={22} className={val.color} />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-white text-lg mb-1">
                          {val.title}
                        </h3>
                        <p className="font-body text-white/60 text-sm leading-relaxed">
                          {val.desc}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-yellow-funky text-charcoal px-5 py-3 rounded-2xl border-2 border-charcoal shadow-funky font-display font-bold text-sm rotate-[-3deg] animate-pulse-scale">
              Since 2024 ✦
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
