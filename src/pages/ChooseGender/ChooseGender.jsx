import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ChooseGender.css';
import ProgressNavbar from '../../components/ProgressNavbar/ProgressNavbar.jsx';
import UploadIcon from '../../assets/Frame 1321314288.svg';
import RefineIcon from '../../assets/Frame 1321314288 (1).svg';
import HeadshotIcon from '../../assets/Frame 1321314288 (2).svg';
import MagicStick from '../../assets/Vector.svg'
import Button from '../../components/Button/Button.jsx';

const steps = [
  {
    icon: UploadIcon,
    title: 'Female',
    cardClass: 'choose-gender-card female',
  },
  {
    icon: RefineIcon,
    title: 'Male',
    cardClass: 'choose-gender-card male',
  },
  {
    icon: HeadshotIcon,
    title: 'Non-Binary',
    cardClass: 'choose-gender-card nonbinary',
  },
];

function ChooseGender() {
  const [selectedGender, setSelectedGender] = useState(null);
  const navigate = useNavigate();

  const handleCardClick = (gender) => {
    setSelectedGender(gender);
  };

  const handleContinue = () => {
    navigate('/choose-style');
  };

  return (
    <div style={{margin: '32px 70px'}}>
      <ProgressNavbar currentStep={1} totalSteps={5} />
      <div className="choose-gender-section">
        
        <div className="glow-wrapper">
          <div className="gradient-glow"></div>
          <div className="glow-text">
            <div className='header-row'>
              <Button
                label={<><span style={{marginRight: '8px'}}>&#8592;</span>Back</>}
                onClick={() => navigate('/')}
                variant="secondary"
              />
              <h1><img src={MagicStick} alt="Classic"></img> Headshot Generator</h1>
              <span></span>
            </div>
            <h2>Choose your Gender</h2>
            <p> Help us tailor your headshots for the most natural and authentic results.</p>
          </div>
        </div>
        <div className="choose-gender-cards">
          {steps.map((step, idx) => (
            <label
              key={idx}
              className={step.cardClass + (selectedGender === step.title ? ' selected' : '')}
              onClick={() => handleCardClick(step.title)}
            >
              <input
                className='choose-gender-cards-radio'
                type="radio"
                name="gender"
                value={step.title}
                checked={selectedGender === step.title}
                onChange={() => handleCardClick(step.title)}
              />
              <img
                src={step.icon}
                alt={step.title}
                className="choose-gender-icon"
              />
              <h3>{step.title}</h3>
            </label>
          ))}
        </div>
        <button
          className={`continue-choose-gender${selectedGender ? ' enabled' : ''}`}
          onClick={handleContinue}
          disabled={!selectedGender}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default ChooseGender;
