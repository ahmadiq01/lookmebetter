import React from 'react';
import './HeadShotCategories.css';
import Img1 from '../../assets/20250204_215734 1.svg'; // Black and white image
import Img2 from '../../assets/20250302_031914 1.svg'; // Man in red shirt
import Img3 from '../../assets/20250204_215910 1.svg'; // Woman in fur coat
import Img4 from '../../assets/20250204_220739 1.svg'; // Woman in pink blazer
import Img5 from '../../assets/20250302_033455 1.svg'; // Blurred image


const HeadShotCategories = () => (
  <section className="headshotcategories-section">
    <div className="glow-wrapper">
      <div className="gradient-glow"></div>
      <div className="glow-text">
        <h2>Explore Our Headshot Categories</h2>
        <p>
          Whether you need a professional headshot, casual look, or a unique
          style, we<br></br>offer various AI-generated headshots to suit your needs.
        </p>
      </div>
    </div>
    <div className="images-grid">
      <img src={Img1} alt="Classic" className="img1" />
      <div className="right-grid">
        <img src={Img2} alt="Male Red Shirt" className="img2" />
        <img src={Img3} alt="Female Fur Coat" className="img3" />
        <img src={Img4} alt="Woman in Pink" className="img4" />

        <div className="img5">
          <img src={Img5} alt="Old Memory" className="img5-bg" />
          <div className="overlay-content">
            <p>Old Memory</p>
            <button>Try It</button>
          </div>
        </div>
      </div>
    </div>

    <button className="view-all-btn">View All</button>
  </section>
);

export default HeadShotCategories;
