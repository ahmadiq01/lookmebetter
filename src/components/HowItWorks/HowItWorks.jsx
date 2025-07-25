import React from 'react';
import './HowItWorks.css';
import UploadIcon from '../../assets/Frame 1321314288.svg';
import RefineIcon from '../../assets/Frame 1321314288 (1).svg';
import HeadshotIcon from '../../assets/Frame 1321314288 (2).svg';

const steps = [
  {
    icon: UploadIcon,
    title: 'Upload Your Photo',
    description: 'Choose your favorite photo to get started.',
    cardClass: 'howitworks-card upload',
  },
  {
    icon: RefineIcon,
    title: 'We Refine It',
    description: 'Our AI enhances and perfects your image.',
    cardClass: 'howitworks-card refine',
  },
  {
    icon: HeadshotIcon,
    title: 'Get Your Headshot',
    description: 'Receive your professional headshot in 48 hours.',
    cardClass: 'howitworks-card headshot',
  },
];

const HowItWorks = () => (
  <section className="howitworks-section">
    <div className="glow-wrapper">
        <div className="gradient-glow"></div>
        <div className="glow-text">
            <h2>How It Works</h2>
            <p>
                Generate your professional AI headshot in 3 simple steps – select your<br></br>package, upload your photo, and have it refined by experts.
            </p>
        </div>
    </div>
    <div className="howitworks-cards">
      {steps.map((step, idx) => (
        <div className={step.cardClass} key={idx}>
          <img src={step.icon} alt={step.title} className="howitworks-icon" />
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default HowItWorks;
