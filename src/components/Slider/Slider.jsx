import React, { useEffect, useRef, useState } from 'react';
import frame1 from '../../assets/Frame 1321314283.svg';
import frame2 from '../../assets/Frame 1321314285.svg';
import frame3 from '../../assets/Frame 1321314286.svg';
import './Slider.css';

const images = [frame1, frame3, frame2];

function Slider() {
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearTimeout(timeoutRef.current);
  }, [current]);

  return (
    <div className="slider-container">
      <div
        className="slider-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((src, idx) => (
          <img key={idx} src={src} alt={`slide-${idx}`} className="slider-image" />
        ))}
      </div>
    </div>
  );
}

export default Slider; 