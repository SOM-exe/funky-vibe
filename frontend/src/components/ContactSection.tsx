import React, { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';
import { DecorativeBlob, DecorativeStar } from './DecorativeBlob';
import { cn } from '@/lib/utils';
import { Send, Mail, MessageSquare } from 'lucide-react';

export function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="relative py-32 bg-charcoal overflow-hidden"
    >
      <DecorativeBlob
        color="yellow"
        size="xl"
        className="-top-20 right-0"
        opacity={0.1}
      />
      <DecorativeBlob
        color="coral"
        size="lg"
        className="bottom-0 -left-16"
        opacity={0.1}
      />

      <DecorativeStar
        className="absolute top-24 left-16 opacity-30 animate-float"
        color="#F5C518"
        size={20}
      />
      <DecorativeStar
        className="absolute bottom-24 right-24 opacity-25 animate-float-slow"
        color="#E8553E"
        size={14}
      />

      <div className="max-w-4xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-funky/15 border border-yellow-funky/30 text-yellow-funky text-sm font-mono-custom mb-6">
            ✦ Get In Touch
          </div>
          <h2 className="font-display font-extrabold text-5xl md:text-7xl text-white leading-tight mb-6">
            Let's Make{' '}
            <span className="text-yellow-funky">Something</span>{' '}
            <span className="text-coral-funky">Wild</span>
          </h2>
          <p className="font-body text-white/60 text-lg max-w-xl mx-auto">
            Got a project in mind? A wild idea? Just want to say hi? We're all ears.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <form
            onSubmit={handleSubmit}
            className="bg-charcoal-light border-2 border-white/10 rounded-3xl p-8 md:p-12 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-body font-medium text-white/70 text-sm flex items-center gap-2">
                  <MessageSquare size={14} />
                  Your Name
                </label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  placeholder="Jane Doe"
                  required
                  className={cn(
                    'w-full px-4 py-3 rounded-xl bg-charcoal border-2 border-white/10 text-white placeholder-white/30',
                    'font-body text-sm focus:outline-none focus:border-yellow-funky transition-colors duration-200'
                  )}
                />
              </div>
              <div className="space-y-2">
                <label className="font-body font-medium text-white/70 text-sm flex items-center gap-2">
                  <Mail size={14} />
                  Email Address
                </label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                  placeholder="jane@example.com"
                  required
                  className={cn(
                    'w-full px-4 py-3 rounded-xl bg-charcoal border-2 border-white/10 text-white placeholder-white/30',
                    'font-body text-sm focus:outline-none focus:border-yellow-funky transition-colors duration-200'
                  )}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-body font-medium text-white/70 text-sm">
                Your Message
              </label>
              <textarea
                value={formState.message}
                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                placeholder="Tell us about your wildest project idea..."
                required
                rows={5}
                className={cn(
                  'w-full px-4 py-3 rounded-xl bg-charcoal border-2 border-white/10 text-white placeholder-white/30 resize-none',
                  'font-body text-sm focus:outline-none focus:border-yellow-funky transition-colors duration-200'
                )}
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className={cn(
                  'btn-funky flex items-center gap-3 px-8 py-4 font-display font-bold text-base rounded-2xl',
                  submitted
                    ? 'bg-lime-funky text-charcoal border-2 border-charcoal shadow-funky'
                    : 'bg-yellow-funky text-charcoal border-2 border-charcoal shadow-funky',
                  'hover:shadow-none focus:outline-none focus:ring-4 focus:ring-yellow-funky/40'
                )}
              >
                {submitted ? (
                  <>
                    <span>Sent! ✓</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send It ✦</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </AnimatedSection>
      </div>
    </section>
  );
}
