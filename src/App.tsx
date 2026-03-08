import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Automation from './components/Automation';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppBubble from './components/WhatsAppBubble';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-900 selection:bg-light-blue selection:text-navy-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Automation />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
      <WhatsAppBubble />
    </div>
  );
}
