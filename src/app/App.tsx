import { useState } from 'react';
import { Header } from '@/app/components/Header';
import { Hero } from '@/app/components/Hero';
import { Features } from '@/app/components/Features';
import { ClimateData } from '@/app/components/ClimateData';
import { Pricing } from '@/app/components/Pricing';
import { AuthModal } from '@/app/components/AuthModal';
import { Footer } from '@/app/components/Footer';

export default function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('login');
  const [selectedPlan, setSelectedPlan] = useState('');

  const handleGetStarted = () => {
    setAuthModalTab('register');
    setAuthModalOpen(true);
  };

  const handleLoginClick = () => {
    setAuthModalTab('login');
    setAuthModalOpen(true);
  };

  const handleSelectPlan = (planName) => {
    setSelectedPlan(planName);
    setAuthModalTab('register');
    setAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Header onLoginClick={handleLoginClick} />
      
      <main>
        <Hero onGetStarted={handleGetStarted} />
        <Features />
        <ClimateData />
        <Pricing onSelectPlan={handleSelectPlan} />
      </main>

      <Footer />

      <AuthModal 
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialTab={authModalTab}
        selectedPlan={selectedPlan}
      />
    </div>
  );
}
