import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import IAAssistant from '../components/IAAssistant';
import UserProfiles from '../components/UserProfiles';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <IAAssistant />
      <UserProfiles />
      <Footer />
    </div>
  );
};

export default HomePage;
