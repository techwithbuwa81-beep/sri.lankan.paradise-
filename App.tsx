import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import ItineraryPlanner from './components/ItineraryPlanner';
import LocalGuideChat from './components/LocalGuideChat';
import Footer from './components/Footer';
import Culture from './components/Culture';
import MapSection from './components/MapSection';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.HOME:
        return (
          <>
            <Hero setView={setCurrentView} />
            <Destinations />
            <Culture />
            <MapSection />
          </>
        );
      case ViewState.PLANNER:
        return <ItineraryPlanner />;
      case ViewState.GUIDE:
        return <LocalGuideChat />;
      default:
        return <Hero setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-950">
      <Navbar currentView={currentView} setView={setCurrentView} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;