import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import frame1 from '../../assets/Frame 1321314284 1.svg';
import frame3 from '../../assets/Frame 1321314285.svg';
import frame2 from '../../assets/Frame 1321314286.svg';
import './Slider.css';
import Button from '../Button/Button';

const slides = [
  {
    image: frame1,
    firstTitle: 'Your perfect headShot,',
    secondTitle: ' Crafted by Professionals',
    description:
      'Transform your photos into high-quality, professional headshot with the power of AI and expert editing. Delivered to you just in 48 hours.',
    buttonText: 'Get Started',
  },
  {
    image: frame2,
    title: 'AI Processing',
    description: 'Our AI transforms your photo into something amazing.',
    buttonText: 'See How It Works',
  },
  {
    image: frame3,
    title: 'Download Result',
    description: 'Get your enhanced photo instantly.',
    buttonText: 'Download Now',
  },
];

function Slider() {
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef(null);
  const navigate = useNavigate();

  const resetTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  // useEffect(() => {
  //   resetTimeout();
  //   timeoutRef.current = setTimeout(() => {
  //     setCurrent((prev) => (prev + 1) % slides.length);
  //   }, 5000);

  //   return () => resetTimeout();
  // }, [current]);

  const handlePrev = () => {
    resetTimeout();
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    resetTimeout();
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const handleButtonClick = () => {
    navigate('/choose-gender');
  };

  return (
    <div className="slider-container">
      <div
        className="slider-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div className="slide" key={idx}>
            <img
              src={slide.image}
              alt={`slide-${idx}`}
              className="slider-image"
            />
            <div className="slide-overlay">
              <h2 className="slide-title">
              <span className="white-text">{slide.firstTitle}</span>
              <span className="blue-text">{slide.secondTitle}</span>
              </h2>
              <p className="slide-description">{slide.description}</p>
              <Button
                onClick={handleButtonClick}
                label={slide.buttonText}
              ></Button>
            </div>
          </div>
        ))}
      </div>

      <div className="slider-controls">
        <button
          className="custom-arrow-btn"
          onClick={handlePrev}
          disabled={current === 0}
        >
          <span className="arrow left-arrow"></span>
        </button>
        <button
          className="custom-arrow-btn"
          onClick={handleNext}
          disabled={current === slides.length - 1}
        >
          <span className="arrow right-arrow"></span>
        </button>
      </div>
    </div>
  );
}

export default Slider;
