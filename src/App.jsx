import React, { useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MenuPackageBuilder from './components/MenuPackageBuilder';
import PortfolioGallery from './components/PortfolioGallery';
import AvailabilityCalendar from './components/AvailabilityCalendar';
import ClientTracker from './components/ClientTracker';
import Footer from './components/Footer';

export default function App() {
  const [selectedIsoDate, setSelectedIsoDate] = useState('2027-01-18');

  return (
    <LanguageProvider>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1">
          <HeroSection />
          <MenuPackageBuilder
            selectedIsoDate={selectedIsoDate}
            onChangeIsoDate={setSelectedIsoDate}
          />
          <PortfolioGallery />
          <AvailabilityCalendar
            selectedIsoDate={selectedIsoDate}
            onSelectIsoDate={setSelectedIsoDate}
          />
          <ClientTracker />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
