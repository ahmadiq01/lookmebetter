import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import FAQs from '../../components/FAQs/FAQs';

const FAQsPage = () => {
  return (
    <div style={{margin: '32px 70px'}}>
      <Navbar />
      <FAQs />
      <Footer />
    </div>
  );
};

export default FAQsPage;
