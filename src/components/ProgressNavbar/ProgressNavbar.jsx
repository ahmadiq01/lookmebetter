import log_out from '../../assets/Group.svg'; // You may need to add a bell icon SVG
import './ProgressNavbar.css';
import logo from '../../assets/image 4.svg';
function ProgressNavbar({ currentStep, totalSteps }) {
  // Calculate fill percentage
  const fillPercent = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="progress-navbar">
      <div className="progress-navbar-brand">
        <img src={logo} alt="LookMeBetter Logo" className="progress-navbar-logo" />
      </div>
      <div className="navbar-progressbar-container">
        <div className="navbar-progressbar-bg">
          <div
            className="navbar-progressbar-fill"
            style={{ width: `${fillPercent}%` }}
          />
        </div>
      </div>
      <div className="navbar-logout">
        <img src={log_out} alt="LookMeBetter Logo" className="navbar-logout-icon" />
      </div>
    </div>
  );
}

export default ProgressNavbar;