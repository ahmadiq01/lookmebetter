import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../components/AdminLayout/AdminLayout';
import './Compaigns.css';
import logo from '../../../assets/image 4.svg';
import avatar from '../../../assets/business 1.svg';

const campaignsData = [
  {
    id: 1,
    icon: '💬',
    title: 'Customer Feedback Request',
    desc: 'We would love to hear your thoughts! Please take a moment to complete .....',
    delivered: '5k',
    opened: '50%',
    clicked: '17%',
    converted: '2%',
    emails: 2,
    status: 'Running',
  },
  {
    id: 2,
    icon: '📧',
    title: 'Weekly Newsletter',
    desc: 'Hi mate! Here is your weekly news letter with the latest news, interesting art....',
    delivered: '5k',
    opened: '50%',
    clicked: '17%',
    converted: '2%',
    emails: 2,
    status: 'Running',
  },
];

function Compaigns() {
  const [tab, setTab] = useState('active');
  const navigate = useNavigate();

  return (
    <AdminLayout title="Compaigns">
      <div className="compaigns-content">
        <div className="compaigns-header-row">
          <h2 className="compaigns-title">Campaigns</h2>
          <button className="compaigns-create-btn">+ Create Campaigns</button>
        </div>
        <div className="compaigns-tabs">
          <button
            className={tab === 'active' ? 'active' : ''}
            onClick={() => setTab('active')}
          >
            Active Campaigns
          </button>
          <button
            className={tab === 'completed' ? 'active' : ''}
            onClick={() => setTab('completed')}
          >
            Completed Campaigns
          </button>
        </div>
        <div className="compaigns-date-filter">
          <span className="compaigns-campaign-count">5 Campaign</span>
          <button className="compaigns-date-btn">
            <span role="img" aria-label="calendar">
              📅
            </span>{' '}
            01 - 05 Jan
          </button>
        </div>
        <div className="compaigns-list">
          {campaignsData.map((c) => (
            <div
              className="compaign-card"
              key={c.id}
              onClick={() => navigate(`/admin/compaigns/${c.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <div className="compaign-card-header">
                <div className="compaign-card-icon">{c.icon}</div>
                <div className="compaign-card-info">
                  <div className="compaign-card-title">{c.title}</div>
                  <div className="compaign-card-desc">{c.desc}</div>
                </div>
                <div className="compaign-card-meta">
                  <span className="compaign-card-emails">
                    <span role="img" aria-label="emails">
                      ✉️
                    </span>{' '}
                    {c.emails}
                  </span>
                  <span className="compaign-card-status running">
                    {c.status}
                  </span>
                </div>
                <button className="compaign-card-menu">...</button>
              </div>
              <div className="compaign-card-stats">
                <div>
                  <div className="compaign-card-stat-value">{c.delivered}</div>
                  <div className="compaign-card-stat-label">Delivered</div>
                </div>
                <div>
                  <div className="compaign-card-stat-value">{c.opened}</div>
                  <div className="compaign-card-stat-label">Opened</div>
                </div>
                <div>
                  <div className="compaign-card-stat-value">{c.clicked}</div>
                  <div className="compaign-card-stat-label">Clicked</div>
                </div>
                <div>
                  <div className="compaign-card-stat-value">{c.converted}</div>
                  <div className="compaign-card-stat-label">Converted</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export default Compaigns;
