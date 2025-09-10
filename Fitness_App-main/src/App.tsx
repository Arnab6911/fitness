import React from 'react';
import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Screenshots from './components/Screenshots';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  return (
    <div className="min-h-screen bg-white">
      <Header 
        onLoginClick={() => setIsLoginOpen(true)}
        isLoggedIn={isLoggedIn}
        user={user}
        onLogout={() => {
          setIsLoggedIn(false);
          setUser(null);
        }}
      />
      <Hero />
      <Features />
      <HowItWorks />
      <Screenshots />
      <Testimonials />
      <Pricing />
      <Footer />
      <LoginModal 
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLogin={(userData) => {
          setIsLoggedIn(true);
          setUser(userData);
          setIsLoginOpen(false);
        }}
      />
    </div>
  );
}

export default App;