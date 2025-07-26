import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import frame1 from '../../assets/Frame 1321314284 1.svg';
import frame3 from '../../assets/Slide3.svg';
import frame2 from '../../assets/Slide2.svg';
import './Slider.css';
import Button from '../Button/Button';

const slides = [
  {
    image: frame1,
    title: 'Your perfect headShot,',
    secondTitle: ' Crafted by Professionals',
    description:
      'Transform your photos into high-quality, professional headshot with the power of AI and expert editing. Delivered to you just in 48 hours.',
    buttonText: 'Get Started',
  },
  {
    image: frame2,
    title: 'Explore Our Headshot Styles',
    description: 'Choose from a variety of headshot styles, including professional, casual, outdoor, and more.',
    buttonText: 'Explore Packages',
  },
  {
    image: frame3,
    title: 'Crafted by Professionals',
    description: 'Your photos are enhanced by expert professionals who combine AI power with human touch to deliver flawless, high-quality headshots, ensuring the best results.',
    buttonText: 'Generate Now',
  },
];

function Slider() {
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef(null);
  const navigate = useNavigate();

  const resetTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => resetTimeout();
  }, [current]);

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
            <div className={`slide-overlay${idx === 1 ? ' slide-overlay-right' : ''}`}>
              <h2 className={`slide-title`}>
                <span className={`${idx === 1 ? ' slide-title-dark' : 'white-text'}`}>{slide.title}</span>
                <span className="blue-text">{slide.secondTitle}</span>
              </h2>
              <p className={`slide-description${idx === 1 ? ' slide-description-dark' : ''}`}>{slide.description}</p>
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
