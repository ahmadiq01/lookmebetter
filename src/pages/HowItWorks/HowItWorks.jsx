import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import HowItWorks from '../../components/HowItWorks/HowItWorks';

const HowItWorksPage = () => {
  return (
    <div style={{margin: '32px 70px'}}>
      <Navbar />
      <HowItWorks />
      <Footer />
    </div>
  );
};

export default HowItWorksPage;
