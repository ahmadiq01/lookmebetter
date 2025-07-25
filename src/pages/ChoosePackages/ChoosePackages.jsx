import React, { useState } from 'react';
import './ChoosePackages.css';
import Button from '../../components/Button/Button';
import logo from '../../assets/image 4.svg';
import '../../components/ChoosePackage/ChoosePackage.css';
import professional from '../../assets/image 44.svg';
import business from '../../assets/20250204_220718.svg';
import { useNavigate } from 'react-router-dom';

const packages = [
  {
    key: 'professional',
    img: professional,
    title: 'Professional Essence',
    desc: 'Give your image a professional edge with clean, impactful, and elegant shots. Perfect for standing out in the job market and making a strong first impression.',
    tags: ['LinkedIn', 'Portfolios', "CV's"],
    tagColor: 'lavender',
    payment: false,
  },
  {
    key: 'business',
    img: business,
    title: 'Business & Job',
    desc: 'Showcase your professional side with energy and style. This package is ideal for those who work with their image and want to communicate competence, ambition, and vision across all platforms.',
    tags: ['Entrepreneurs', 'Freelancers', 'Personal branding'],
    tagColor: 'mint',
    payment: false,
  },
  {
    key: 'social',
    img: professional,
    title: 'Social & Trendy',
    desc: 'Let your profile speak loud and clear! Modern, creative, and attention-grabbing shots designed to boost your presence online. Perfect for influencers, content creators, or anyone who wants to stand out on social media.',
    tags: ['Instagram', 'Digital creators', 'Tiktok'],
    tagColor: 'pink',
    payment: false,
  },
  {
    key: 'casual',
    img: professional,
    title: 'Casual & Lifestyle',
    desc: 'Natural, relaxed, and authentic. This package is for those who want to express their true selves through warm, candid, lifestyle-inspired photos that tell a story without filters.',
    tags: ['Dating apps', 'Personal use', 'Blogs'],
    tagColor: 'peach',
    payment: true,
    options: [
      { label: '15 photos (10 + 5 bonus)', price: '€14.90' },
      { label: '20 photos', price: '€39.90' },
    ],
  },
];

const goldenPackage = {
  title: 'Golden MIX',
  price: '€39.90',
  desc: "Can't choose? We've got you covered! Golden MIX is a curated selection of 50 diverse photos—from professional to casual and everything in between. A perfect option for anyone who wants variety, creativity, and impact in one go.",
  tags: ['Personal books', 'Gifts', 'multi-platform content'],
  tagColor: 'gold',
  badge: 'Golden Package',
  priceNote: '(50 fixed photos)',
};

const paymentOptions = [
  { label: '15 photos (10 + 5 bonus)', price: '€14.90' },
  { label: '20 photos', price: '€39.90' },
];

function ChoosePackages() {
  const [expanded, setExpanded] = useState({});
  const [selectedOption, setSelectedOption] = useState({});
  const navigate = useNavigate();

  const handleExpand = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleOptionChange = (key, idx) => {
    setSelectedOption((prev) => ({ ...prev, [key]: idx }));
  };
  return (
    <div className="choose-packages-section">
      <div className="header-row">
        <Button
          label={
            <>
              <span style={{ marginRight: '8px' }}>&#8592;</span>Back
            </>
          }
          onClick={() => navigate('/choose-gender')}
          variant="secondary"
        />
        <img src={logo} alt="Classic" />
        <span></span>
      </div>
      {/* here in this attachment you can see that in first two cards the content in desription is less than the last one so the last cards lenght is greater than first two card which doesn't look great.
      @ChoosePackage.css  so here what I want is that all card should take the same space for content. if any card has long content then other card should also take the same space for content and in all cards look in a symmetry.  */}
      <div className="container-fluid px-0">
        <div className="row g-4" style={{ alignItems: 'stretch' }}>
          {/* First three cards - will be in one row on large screens, stacked on mobile */}
          {packages.slice(0, 3).map((pkg, idx) => (
            <div className="col-12 col-md-6 col-lg-4" key={pkg.key}>
              <div
                className={`package-card${expanded[pkg.key] ? ' expanded' : ''}`}
              >
                <div className="package-img-wrapper">
                  <img src={pkg.img} alt={pkg.title} className="package-img" />
                  <div className="package-arrows">
                    <button className="arrow-btn" aria-label="Previous">
                      &#60;
                    </button>
                    <button className="arrow-btn active" aria-label="Next">
                      &#62;
                    </button>
                  </div>
                </div>
                <div className="package-info">
                  <h3>{pkg.title}</h3>
                  <p>{pkg.desc}</p>
                  <div className="section-tags">
                    <div className="package-tags">
                      {pkg.tags.map((tag) => (
                        <span
                          className={`package-tag ${pkg.tagColor}`}
                          key={tag}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  {/* Show payment options and proceed button for all four cards when expanded */}
                  {expanded[pkg.key] && (
                    <div className="package-payment">
                      {paymentOptions.map((opt, i) => (
                        <label key={opt.label} className="payment-option">
                          <input
                            type="radio"
                            name={`payment-${pkg.key}`}
                            checked={selectedOption[pkg.key] === i}
                            onChange={() => handleOptionChange(pkg.key, i)}
                          />
                          <span>{opt.label}</span>
                          <span className="option-price">{opt.price}</span>
                        </label>
                      ))}
                      <button className="proceed-btn">
                        Proceed to payment
                      </button>
                    </div>
                  )}
                  <button
                    className="show-more-btn"
                    onClick={() => handleExpand(pkg.key)}
                  >
                    {expanded[pkg.key] ? 'See less' : 'See More'}
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Fourth card and Golden package - will be in one row on medium/large screens, stacked on mobile */}
          <div className="col-12 col-md-6 col-lg-4">
            <div
              className={`package-card${expanded[packages[3].key] ? ' expanded' : ''}`}
            >
              <div className="package-img-wrapper">
                <img
                  src={packages[3].img}
                  alt={packages[3].title}
                  className="package-img"
                />
                <div className="package-arrows">
                  <button className="arrow-btn" aria-label="Previous">
                    &#60;
                  </button>
                  <button className="arrow-btn active" aria-label="Next">
                    &#62;
                  </button>
                </div>
              </div>
              <div className="package-info">
                <h3>{packages[3].title}</h3>
                <p>{packages[3].desc}</p>
                <div className="section-tags">
                  <div className="package-tags">
                    {packages[3].tags.map((tag) => (
                      <span
                        className={`package-tag ${packages[3].tagColor}`}
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {/* Show payment options and proceed button for all four cards when expanded */}
                {expanded[packages[3].key] && (
                  <div className="package-payment">
                    {paymentOptions.map((opt, i) => (
                      <label key={opt.label} className="payment-option">
                        <input
                          type="radio"
                          name={`payment-${packages[3].key}`}
                          checked={selectedOption[packages[3].key] === i}
                          onChange={() =>
                            handleOptionChange(packages[3].key, i)
                          }
                        />
                        <span>{opt.label}</span>
                        <span className="option-price">{opt.price}</span>
                      </label>
                    ))}
                    <button className="proceed-btn">Proceed to payment</button>
                  </div>
                )}
                <button
                  className="show-more-btn"
                  onClick={() => handleExpand(packages[3].key)}
                >
                  {expanded[packages[3].key] ? 'See less' : 'See More'}
                </button>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-12 col-lg-8">
            <div className="package-card golden">
              <div className="golden-info">
                <div className="golden-header">
                  <h3 className="golden-title">{goldenPackage.title}</h3>
                  <span className="golden-badge">{goldenPackage.badge}</span>
                </div>
                <div className="golden-price-row">
                  <span className="golden-price">{goldenPackage.price}</span>
                  <span className="golden-price-note">
                    {goldenPackage.priceNote}
                  </span>
                </div>
                <p className="golden-desc">{goldenPackage.desc}</p>
                <div className="package-tags">
                  {goldenPackage.tags.map((tag) => (
                    <span className="package-tag gold" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  className="golden-proceed-btn"
                  onClick={() => navigate('/payment-setup')}
                >
                  Proceed to payment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ChoosePackages;
