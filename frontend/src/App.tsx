import React from 'react';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { FeaturesSection } from './components/FeaturesSection';
import { AboutSection } from './components/AboutSection';
import { ManifestoSection } from './components/ManifestoSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <MarqueeSection />
        <FeaturesSection />
        <AboutSection />
        <ManifestoSection />
        <MarqueeSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
