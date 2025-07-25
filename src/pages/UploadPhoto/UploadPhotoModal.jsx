import React from 'react';
import { useNavigate } from 'react-router-dom';
import './UploadPhotoModal.css';
import business1 from '../../assets/business 1.svg';
import business2 from '../../assets/business 2.svg';
import mafia1 from '../../assets/mafia 1.svg';
import mafia2 from '../../assets/mafia 2.svg';
import professional1 from '../../assets/professional 1.svg';
import professional2 from '../../assets/professional 2.svg';
import logo from '../../assets/image 4.svg';

const sampleImages = [business1, business2, mafia1, mafia2, professional1, professional2];

function UploadPhotoModal({ onClose }) {
  const navigate = useNavigate();
  const handleContinueWithEmail = () => {
    navigate('/choose-packages');
  };
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-left">
          <img src={logo} alt="Look Me Better Logo" className="modal-logo" />
          <h2>Sign in for expert <span className="modal-blue">AI portraits</span>.</h2>
          <div className="modal-sample-grid">
            {sampleImages.map((img, i) => (
              <div className="modal-sample-img" key={i}>
                <img src={img} alt={`Sample ${i+1}`} />
              </div>
            ))}
          </div>
          <div className="modal-testimonial">
            <div className="modal-testimonial-avatar">
              <img src={business1} alt="Testimonial Avatar" />
            </div>
            <div>
              <div className="modal-testimonial-name">Larry Jones</div>
              <div className="modal-testimonial-text">I'm just starting to use the site, but so far the process feels smooth and easy. Uploading photos was straightforward, and I'm excited to see how the final headshots turn out!</div>
              <a href="#" className="modal-testimonial-link">Read all reviews</a>
            </div>
          </div>
        </div>
        <div className="modal-right">
          <h3>Login to start your AI makeover.</h3>
          <button className="modal-social modal-google"><span className="modal-google-icon" />Continue with Google</button>
          <button className="modal-social modal-facebook"><span className="modal-facebook-icon" />Continue with Facebook</button>
          <button className="modal-social modal-apple"><span className="modal-apple-icon" />Continue with Apple</button>
          <div className="modal-divider">OR</div>
          <input className="modal-email-input" type="email" placeholder="Type your email address" />
          <button className="modal-email-btn" onClick={handleContinueWithEmail}>Continue with email</button>
          <div className="modal-terms">By continuing, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></div>
        </div>
      </div>
    </div>
  );
}

export default UploadPhotoModal; 