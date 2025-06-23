import { Link } from 'react-router-dom';
import './Navbar.css';
import logo from '../../assets/image 4.svg';
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <img src={logo} alt="LookMeBetter Logo" className="navbar-logo" />
      </div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/how-it-works">How It Works</Link></li>
        <li><Link to="/pricing">Pricing</Link></li>
        <li><Link to="/faqs">FAQs</Link></li>
      </ul>
      <div className="navbar-actions">
        <select className="navbar-language">
          <option value="en">🇬🇧</option>
        </select>
        <button className="navbar-login">Login</button>
      </div>
    </nav>
  );
}

export default Navbar;