import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EnduranceStrategySection } from './components/EnduranceStrategySection';
import { FertilitySection } from './components/FertilitySection';
import { SessionsSection } from './components/SessionsSection';
import { BookingMode, BookingSection } from './components/BookingSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';

export default function App() {
  const [bookingMode, setBookingMode] = useState<BookingMode>('60');

  const handleSelectFreeIntro = () => {
    setBookingMode('free');
    const el = document.getElementById('schedule');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF] flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#FF0619] selection:text-white">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <EnduranceStrategySection />
        <FertilitySection onSelectFreeIntro={handleSelectFreeIntro} />
        <SessionsSection onSelectFreeIntro={handleSelectFreeIntro} />
        <BookingSection selectedMode={bookingMode} onModeChange={setBookingMode} />
        <FAQSection />
      </main>

      <Footer />
    </div>
  );
}
