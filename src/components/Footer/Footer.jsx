import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>AI PHOTOS</h3>
          <p>LOOKMEBETTER effortlessly transforms your photos into professional headshots using advanced AI technology, providing high-quality results in just a few simple steps.</p>
        </div>
        <div className="footer-section">
          <h3>Useful Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/how-it-works">How It Works</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/faqs">FAQs</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Subscribe</h3>
          <input type="text" placeholder="Enter your email" className="footer-email" />
          <button className="footer-subscribe">Login</button>
          <p>By subscribing, you agree to our terms and privacy policy.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-links">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-of-service">Terms of Service</a>
        </div>
        <div className="footer-social">
          <a href="#">f</a>
          <a href="#">x</a>
          <a href="#">in</a>
        </div>
        <p>© 2025 LOOKMEBETTER. All rights reserved</p>
      </div>
    </footer>
  );
}

export default Footer;