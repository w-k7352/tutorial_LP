import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Symptoms from './components/Symptoms';
import Features from './components/Features';
import Flow from './components/Flow';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Access from './components/Access';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <Symptoms />
        <Features />
        <Flow />
        <Testimonials />
        <Pricing />
        <Access />
      </main>
      <Footer />
    </div>
  );
}

export default App;
