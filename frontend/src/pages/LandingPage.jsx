import React, { useState } from 'react';
import Hero from '../components/Hero';
import DemoVideo from '../components/DemoVideo';
import Features from '../components/Features';
import CaseStudy from '../components/CaseStudy';
import Pricing from '../components/Pricing';
import CTABanner from '../components/CTABanner';
import Conference from '../components/Conference';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div className="landing-page" style={{ background: '#000000', minHeight: '100vh' }}>
      <Hero />
      <DemoVideo />
      <Features />
      <CaseStudy />
      <Pricing />
      <CTABanner />
      <Conference />
      <Footer />
    </div>
  );
};

export default LandingPage;