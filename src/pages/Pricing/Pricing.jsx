import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import ChoosePackage from '../../components/ChoosePackage/ChoosePackage';

const PricingPage = () => {
  return (
    <div style={{margin: '32px 70px'}}>
      <Navbar />
      <ChoosePackage />
      <Footer />
    </div>
  );
};

export default PricingPage;
