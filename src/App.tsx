import React from 'react';
import { Ticker } from './components/Ticker';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RiseSection } from './components/RiseSection';
import { EditorialSection } from './components/EditorialSection';
import { Vandala100Strip } from './components/Vandala100Strip';
import { NewsletterStrip } from './components/NewsletterStrip';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Ticker />
      <Navbar />
      <Hero />
      <RiseSection />
      <EditorialSection />
      <Vandala100Strip />
      <NewsletterStrip />
      <Footer />
    </div>
  );
}

export default App;
