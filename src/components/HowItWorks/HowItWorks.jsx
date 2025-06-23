import React from 'react';
import './HowItWorks.css';
import UploadIcon from '../../assets/Frame 1321314283.svg';
import RefineIcon from '../../assets/Frame 1321314285.svg';
import HeadshotIcon from '../../assets/Frame 1321314286.svg';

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
    <div class="glow-wrapper">
        <div class="gradient-glow"></div>
        <div class="glow-text">
            <h2>How It Works</h2>
            <p>
                Generate your professional AI headshot in 3 simple steps – select your package, upload your photo, and have it refined by experts.
            </p>
        </div>
    </div>
    <div className="howitworks-heading">
        {/* <h2 className="how-it-works-title">How It Works</h2>
        <p className='how-it-works-subtitle'>
            Generate your professional AI headshot in 3 simple steps – select your package, upload your photo, and have it refined by experts.
        </p> */}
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
