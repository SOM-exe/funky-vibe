import React from 'react';
import { DecorativeStar } from './DecorativeBlob';
import { cn } from '@/lib/utils';
import { SiGithub, SiInstagram, SiX } from 'react-icons/si';
import { Heart } from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: SiGithub, href: '#', label: 'GitHub' },
  { icon: SiInstagram, href: '#', label: 'Instagram' },
  { icon: SiX, href: '#', label: 'X (Twitter)' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'funky-vibe'
  );

  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-charcoal border-t-2 border-yellow-funky/20 overflow-hidden">
      {/* Top accent bar */}
      <div className="h-1 bg-gradient-to-r from-yellow-funky via-coral-funky to-magenta-funky" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden">
                <img
                  src="/assets/generated/logo-mark.dim_256x256.png"
                  alt="FunkyVibe Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display font-extrabold text-xl text-yellow-funky">
                FUNKY<span className="text-coral-funky">VIBE</span>
              </span>
            </div>
            <p className="font-body text-white/50 text-sm leading-relaxed max-w-xs">
              Making the web a more vibrant, expressive, and delightful place — one funky pixel at a time.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={cn(
                    'w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center',
                    'text-white/50 hover:text-yellow-funky hover:border-yellow-funky/50',
                    'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-funky/50'
                  )}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-body text-white/50 hover:text-yellow-funky text-sm transition-colors duration-200 animated-underline focus:outline-none focus:text-yellow-funky"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tagline / CTA */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-6">
              Ready to Get Funky?
            </h4>
            <p className="font-body text-white/50 text-sm leading-relaxed">
              Drop us a line and let's create something that breaks the mold.
            </p>
            <button
              onClick={() => handleNavClick('#contact')}
              className={cn(
                'btn-funky px-6 py-3 font-display font-bold text-sm rounded-xl',
                'bg-yellow-funky text-charcoal border-2 border-charcoal shadow-funky',
                'hover:shadow-none focus:outline-none focus:ring-4 focus:ring-yellow-funky/40'
              )}
            >
              Start a Project ✦
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-white/30 text-sm">
            © {year} FunkyVibe. All rights reserved.
          </p>
          <p className="font-body text-white/30 text-sm flex items-center gap-1.5">
            Built with{' '}
            <Heart
              size={14}
              className="text-coral-funky fill-coral-funky"
            />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-funky hover:text-yellow-light transition-colors duration-200 focus:outline-none focus:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>

      {/* Decorative star */}
      <DecorativeStar
        className="absolute bottom-8 right-12 opacity-10"
        color="#F5C518"
        size={40}
      />
    </footer>
  );
}
