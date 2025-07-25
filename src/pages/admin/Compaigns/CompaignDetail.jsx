import React from 'react';
import './Compaigns.css';
import logo from '../../../assets/image 4.svg';
import avatar from '../../../assets/business 1.svg';
import campaignIcon from '../../../assets/mafia 1.svg'; // Use a blue SVG as placeholder

function CompaignDetail() {
  return (
    <div className="admin-dashboard-root">
      <aside className="admin-sidebar">
        <img src={logo} alt="Logo" className="admin-logo" />
        <nav className="admin-nav">
          <a href="/admin/dashboard">Dashboard</a>
          <a href="/admin/orders">Orders</a>
          <a href="/admin/editors">Editors</a>
          <a className="active" href="/admin/compaigns">Campaigns</a>
        </nav>
      </aside>
      <main className="admin-main">
        <header className="admin-header">
          <div className="admin-header-left">
            <span className="admin-header-title">Campaigns <span className="admin-header-breadcrumb">&gt; Customer Feedback Request</span></span>
            <button className="admin-header-menu">
              <span className="admin-header-menu-icon">&#9776;</span>
            </button>
          </div>
          <div className="admin-header-right">
            <div className="admin-lang-select">
              <span role="img" aria-label="flag">🇦🇺</span> English <span className="admin-lang-arrow">▼</span>
            </div>
            <button className="admin-header-bell">
              <span role="img" aria-label="bell">🔔</span>
            </button>
            <img src={avatar} alt="Admin" className="admin-header-avatar" />
            <span className="admin-header-admin">Admin ▼</span>
          </div>
        </header>
        <div className="compaign-detail-2col">
          <div className="compaign-detail-maincol">
            <div className="compaign-detail-header-row">
              <h2 className="compaign-detail-title">Customer Feedback Request</h2>
              <select className="compaign-detail-status-dropdown" defaultValue="Running">
                <option value="Running">Running</option>
                <option value="Paused">Paused</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="compaign-detail-card2">
              <div className="compaign-detail-card2-iconwrap">
                <img src={campaignIcon} alt="icon" className="compaign-detail-card2-icon" />
              </div>
              <div className="compaign-detail-card2-info">
                <div className="compaign-detail-card2-title">Customer Feedback Request</div>
                <div className="compaign-detail-card2-desc">We would love to hear your thoughts! Please take a moment to complete our customer feedback survey. Your input helps us improve our services and tailor future offerings to better suit your needs.</div>
              </div>
            </div>
            <div className="compaign-detail-stats-row2">
              <div className="compaign-detail-stat-card2">
                <div className="compaign-detail-stat2-title">Total Delivered</div>
                <div className="compaign-detail-stat2-value">5k</div>
                <div className="compaign-detail-stat2-note">12% more as compared to previous week</div>
              </div>
              <div className="compaign-detail-stat-card2">
                <div className="compaign-detail-stat2-title">Campaign Opened</div>
                <div className="compaign-detail-stat2-value">50%</div>
                <div className="compaign-detail-stat2-note">12% more as compared to previous week</div>
              </div>
              <div className="compaign-detail-stat-card2">
                <div className="compaign-detail-stat2-title">Campaign Clicked</div>
                <div className="compaign-detail-stat2-value">17%</div>
                <div className="compaign-detail-stat2-note">12% more as compared to previous week</div>
              </div>
              <div className="compaign-detail-stat-card2">
                <div className="compaign-detail-stat2-title">Conversion</div>
                <div className="compaign-detail-stat2-value">2%</div>
                <div className="compaign-detail-stat2-note">12% more as compared to previous week</div>
              </div>
            </div>
          </div>
          <div className="compaign-detail-sidecol">
            <div className="compaign-detail-side-card2">
              <div className="compaign-detail-side2-title">Campaign Details</div>
              <div className="compaign-detail-side2-row"><span>Start Date:</span><span>2025-10-28</span></div>
              <div className="compaign-detail-side2-row"><span>End Date:</span><span>2025-10-28</span></div>
              <div className="compaign-detail-side2-row"><span>Status:</span><span>Running</span></div>
              <div className="compaign-detail-side2-row"><span>Audience:</span><span>Registered users</span></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default CompaignDetail; 