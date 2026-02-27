import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Contact', href: '#contact' },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-charcoal/95 backdrop-blur-md border-b border-yellow-funky/20 shadow-lg py-3'
          : 'bg-transparent py-5'
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('#home')}
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Go to home"
        >
          <div className="relative w-10 h-10 overflow-hidden rounded-xl">
            <img
              src="/assets/generated/logo-mark.dim_256x256.png"
              alt="Funky Vibe Logo"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
          </div>
          <span
            className={cn(
              'font-display font-800 text-xl tracking-tight transition-colors duration-300',
              scrolled ? 'text-yellow-funky' : 'text-yellow-funky'
            )}
          >
            FUNKY<span className="text-coral-funky">VIBE</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    'relative px-4 py-2 font-body font-medium text-sm tracking-wide transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-funky/50',
                    'animated-underline',
                    isActive
                      ? 'text-yellow-funky'
                      : scrolled
                      ? 'text-white/80 hover:text-yellow-funky'
                      : 'text-white/90 hover:text-yellow-funky'
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-yellow-funky" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => handleNavClick('#contact')}
            className={cn(
              'btn-funky px-5 py-2.5 text-sm font-display font-bold rounded-xl border-2 border-charcoal',
              'bg-yellow-funky text-charcoal shadow-funky',
              'hover:shadow-none focus:outline-none focus:ring-2 focus:ring-yellow-funky/50'
            )}
          >
            Let's Talk ✦
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-funky/50"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden overflow-hidden transition-all duration-300',
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="bg-charcoal/98 backdrop-blur-md border-t border-yellow-funky/20 px-6 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-left px-4 py-3 font-body font-medium text-white/80 hover:text-yellow-funky hover:bg-white/5 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-funky/50"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('#contact')}
            className="mt-2 px-5 py-3 font-display font-bold text-charcoal bg-yellow-funky rounded-xl border-2 border-charcoal shadow-funky hover:shadow-none transition-all duration-200 focus:outline-none"
          >
            Let's Talk ✦
          </button>
        </div>
      </div>
    </header>
  );
}
