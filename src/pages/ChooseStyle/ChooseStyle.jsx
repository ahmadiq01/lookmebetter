import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ChooseStyle.css';
import ProgressNavbar from '../../components/ProgressNavbar/ProgressNavbar.jsx';
import MagicStick from '../../assets/Vector.svg';
import business1 from '../../assets/business 1.svg';
import business2 from '../../assets/business 2.svg';
import mafia1 from '../../assets/mafia 1.svg';
import mafia2 from '../../assets/mafia 2.svg';
import professional1 from '../../assets/professional 1.svg';
import professional2 from '../../assets/professional 2.svg';
import Button from '../../components/Button/Button.jsx';

const styleOptions = [
  { label: 'Business', img: business1 },
  { label: 'Professional', img: professional1 },
  { label: 'Mafia', img: mafia1 },
  { label: 'Professional', img: professional2 },
  { label: 'Mafia', img: mafia2 },
  { label: 'Business', img: business2 },
  // repeat or add more for 18-24 items
  { label: 'Business', img: business1 },
  { label: 'Professional', img: professional1 },
  { label: 'Mafia', img: mafia1 },
  { label: 'Professional', img: professional2 },
  { label: 'Mafia', img: mafia2 },
  { label: 'Business', img: business2 },
  { label: 'Business', img: business1 },
  { label: 'Professional', img: professional1 },
  { label: 'Mafia', img: mafia1 },
  { label: 'Professional', img: professional2 },
  { label: 'Mafia', img: mafia2 },
  { label: 'Business', img: business2 },
];

const filterTabs = [
  'All',
  'Business',
  'Mafia',
  'Professional',
  'Chrono',
];

function ChooseStyle() {
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const navigate = useNavigate();

  const handleCardClick = (idx) => {
    setSelectedStyle((prev) => {
      if (prev.includes(idx)) {
        return prev.filter((i) => i !== idx);
      } else {
        return [...prev, idx];
      }
    });
  };

  const handleContinue = () => {
    navigate('/upload-photo');
  };

  const filteredOptions =
    activeTab === 'All'
      ? styleOptions
      : styleOptions.filter((opt) => opt.label === activeTab);

  return (
    <div style={{margin: '32px 70px'}}>
      <ProgressNavbar currentStep={2} totalSteps={5}/>
      <div className="choose-style-section">
        <div className="glow-wrapper">
          <div className="gradient-glow"></div>
          <div className="glow-text">
            <div className='header-row'>
              <Button
                label={<><span style={{marginRight: '8px'}}>&#8592;</span>Back</>}
                onClick={() => navigate('/choose-gender')}
                variant="secondary"
              />
              <h1><img src={MagicStick} alt="Classic"/> Headshot Generator</h1>
              <span></span>
            </div>
            <h2>Choose Your Headshot Style</h2>
            <p>Browse styles tailored for your gender to find the perfect look for your professional and personal needs.</p>
          </div>
        </div>
        <div className="choose-style-tabs">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              className={`choose-style-tab${activeTab === tab ? ' active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="choose-style-cards">
          {filteredOptions.map((option, idx) => (
            <label
              key={idx}
              className={`choose-style-card${selectedStyle.includes(idx) ? ' selected' : ''}`}
              onClick={() => handleCardClick(idx)}
            >
              <input
                className='choose-style-cards-checkbox'
                type="checkbox"
                name="style"
                value={option.label}
                checked={selectedStyle.includes(idx)}
                onChange={() => handleCardClick(idx)}
              />
              <img
                src={option.img}
                alt={option.label}
                className="choose-style-icon"
              />
              <h3>{option.label}</h3>
            </label>
          ))}
        </div>
        <button
          className={`continue-choose-style${selectedStyle.length ? ' enabled' : ''}`}
          onClick={handleContinue}
          disabled={!selectedStyle.length}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default ChooseStyle; 