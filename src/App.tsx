import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EnduranceStrategySection } from './components/EnduranceStrategySection';
import { FertilitySection } from './components/FertilitySection';
import { OfferSection } from './components/OfferSection';
import { BookingSection } from './components/BookingSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF] flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#FF0619] selection:text-white">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <EnduranceStrategySection />
        <FertilitySection />
        <OfferSection />
        <BookingSection />
        <FAQSection />
      </main>

      <Footer />
    </div>
  );
}
