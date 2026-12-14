import React, { useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MenuEstimator from './components/MenuEstimator';
import PortfolioGallery from './components/PortfolioGallery';
import AvailabilityCalendar from './components/AvailabilityCalendar';
import ClientTracker from './components/ClientTracker';
import Footer from './components/Footer';

export default function App() {
  const [selectedDate, setSelectedDate] = useState(null);

  return (
    <LanguageProvider>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1">
          <HeroSection />
          <MenuEstimator
            selectedDate={selectedDate}
            onClearDate={() => setSelectedDate(null)}
          />
          <PortfolioGallery />
          <AvailabilityCalendar
            selectedDate={selectedDate}
            onSelectDate={(dateObj) => setSelectedDate(dateObj)}
          />
          <ClientTracker />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
