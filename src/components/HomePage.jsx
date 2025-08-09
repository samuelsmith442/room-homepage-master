import React from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';

const HomePage = () => {
  return (
    <div className="bg-white overflow-x-hidden">
      <Header />
      <main className="relative max-w-7xl mx-auto">
        <HeroSection />
        <AboutSection />
      </main>
    </div>
  );
};

export default HomePage;