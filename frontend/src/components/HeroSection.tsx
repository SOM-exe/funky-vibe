import React, { useEffect, useRef } from 'react';
import { DecorativeBlob, DecorativeStar } from './DecorativeBlob';
import { ArrowDown, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = [headlineRef.current, subRef.current, ctaRef.current];
    elements.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      setTimeout(() => {
        if (!el) return;
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 200 + i * 180);
    });
  }, []);

  const handleScrollDown = () => {
    const el = document.getElementById('features');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/assets/generated/hero-bg.dim_1440x900.png)',
          opacity: 0.35,
        }}
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal"
        aria-hidden="true"
      />

      {/* Decorative blobs */}
      <DecorativeBlob
        color="yellow"
        size="xl"
        className="-top-20 -left-20"
        opacity={0.15}
      />
      <DecorativeBlob
        color="coral"
        size="lg"
        className="top-1/3 -right-16"
        opacity={0.18}
      />
      <DecorativeBlob
        color="lime"
        size="md"
        className="bottom-20 left-1/4"
        opacity={0.12}
      />

      {/* Floating decorative stars */}
      <DecorativeStar
        className="absolute top-24 right-1/4 animate-float opacity-70"
        color="#F5C518"
        size={20}
      />
      <DecorativeStar
        className="absolute bottom-1/3 left-16 animate-float-slow opacity-50"
        color="#E8553E"
        size={14}
      />
      <DecorativeStar
        className="absolute top-1/2 right-16 animate-float opacity-60"
        color="#7EC845"
        size={18}
      />

      {/* Spinning ring */}
      <div
        className="absolute top-32 right-32 w-24 h-24 border-2 border-dashed border-yellow-funky/30 rounded-full animate-spin-slow"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-40 left-24 w-16 h-16 border-2 border-dashed border-coral-funky/30 rounded-full animate-spin-slow"
        style={{ animationDirection: 'reverse' }}
        aria-hidden="true"
      />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-funky/40 bg-yellow-funky/10 text-yellow-funky text-sm font-mono-custom mb-8 backdrop-blur-sm">
          <Zap size={14} className="animate-pulse" />
          <span>Bold. Funky. Unapologetic.</span>
          <Zap size={14} className="animate-pulse" />
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-display font-extrabold text-6xl md:text-8xl lg:text-9xl leading-none tracking-tighter text-white mb-6"
        >
          <span className="block">MAKE IT</span>
          <span className="block relative">
            <span className="text-yellow-funky">FUNKY</span>
            <span className="text-coral-funky">.</span>
          </span>
        </h1>

        {/* Subheadline */}
        <p
          ref={subRef}
          className="font-body text-lg md:text-2xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Where bold design meets advanced UX. We craft digital experiences that
          make people stop, stare, and{' '}
          <span className="text-yellow-funky font-semibold">feel something</span>.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              const el = document.getElementById('features');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className={cn(
              'btn-funky px-8 py-4 text-lg font-display font-bold rounded-2xl',
              'bg-yellow-funky text-charcoal border-2 border-charcoal shadow-funky-lg',
              'hover:shadow-none focus:outline-none focus:ring-4 focus:ring-yellow-funky/40'
            )}
          >
            Explore the Vibe ✦
          </button>
          <button
            onClick={() => {
              const el = document.getElementById('about');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className={cn(
              'btn-funky px-8 py-4 text-lg font-display font-bold rounded-2xl',
              'bg-transparent text-white border-2 border-white/40',
              'hover:border-coral-funky hover:text-coral-funky focus:outline-none focus:ring-4 focus:ring-coral-funky/40'
            )}
          >
            Our Story →
          </button>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { value: '100+', label: 'Projects' },
            { value: '∞', label: 'Creativity' },
            { value: '0', label: 'Boring Days' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-extrabold text-3xl text-yellow-funky">
                {stat.value}
              </div>
              <div className="font-body text-sm text-white/50 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-yellow-funky transition-colors duration-300 focus:outline-none group"
        aria-label="Scroll down"
      >
        <span className="font-mono-custom text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={18} className="animate-bounce group-hover:text-yellow-funky" />
      </button>
    </section>
  );
}
