import React from 'react';
import './ChoosePackage.css';
import PackageCards from './PackageCards';

const ChoosePackage = () => (
    <section className="choosepackage-section">
      <div className="glow-wrapper">
        <div className="gradient-glow"></div>
        <div className="glow-text">
          <h2>Choose your Package</h2>
          <p>Choose the package that fits your needs and get high-quality.</p>
        </div>
      </div>
      <PackageCards />
    </section>
);

export default ChoosePackage;