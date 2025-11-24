import React from 'react';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import PrincipalMessage from './components/PrincipalMessage';
import InfoGrid from './components/InfoGrid';
import NewsSection from './components/NewsSection';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <TopBar />
      <Navbar />
      <main>
        <HeroCarousel />
        <PrincipalMessage />
        <InfoGrid />
        <NewsSection />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
}

export default App;