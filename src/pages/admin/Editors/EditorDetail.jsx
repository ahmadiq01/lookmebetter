import React from 'react';
import './Editors.css';
import logo from '../../../assets/image 4.svg';
import avatar from '../../../assets/professional 1.svg';

function EditorDetail() {
  return (
    <div className="admin-dashboard-root">
      <aside className="admin-sidebar">
        <img src={logo} alt="Logo" className="admin-logo" />
        <nav className="admin-nav">
          <a href="/admin/dashboard">Dashboard</a>
          <a href="/admin/orders">Orders</a>
          <a className="active" href="/admin/editors">Editors</a>
          <div className="admin-nav-group">
            <a href="#">Campaigns</a>
            <span className="admin-nav-arrow">&#8250;</span>
          </div>
        </nav>
      </aside>
      <main className="admin-main">
        <header className="admin-header">
          <div className="admin-header-left">
            <span className="admin-header-title">Editors &gt; Alessandro</span>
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
        <div className="editor-detail-content">
          <h2 className="editor-detail-title">Profile</h2>
          <div className="editor-detail-card">
            <div className="editor-detail-avatar-section">
              <img src={avatar} alt="Editor" className="editor-detail-avatar" />
              <div className="editor-detail-info-main">
                <div className="editor-detail-name">Alessandro Joe</div>
                <div className="editor-detail-id">Editor ID: 015</div>
                <div className="editor-detail-date">Start Date: 6th May,2025</div>
              </div>
            </div>
            <div className="editor-detail-info-side">
              <div><span>Phone:</span> <a href="tel:123456789">1.234.567,89</a></div>
              <div><span>Email:</span> <a href="mailto:alessandro@gmail.com">alessandro@gmail.com</a></div>
              <div><span>ID:</span> 015</div>
              <div><span>Experience:</span> 5 Years</div>
              <div><span>Gender:</span> Female</div>
            </div>
          </div>
          <div className="editor-detail-tabs">
            <button className="editor-detail-tab active">Order In-Progress</button>
            <button className="editor-detail-tab">Completed Orders</button>
          </div>
          <div className="editor-detail-table-wrapper">
            <table className="editor-detail-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>User Name</th>
                  <th>Order Date</th>
                  <th>Categories</th>
                  <th>Order Status</th>
                  <th>Editor</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {[1,2,3].map((row) => (
                  <tr key={row}>
                    <td>#A1023</td>
                    <td>Sofia Romano</td>
                    <td>2025-10-28</td>
                    <td>Outdoor,...</td>
                    <td>Editing</td>
                    <td>Alessandro</td>
                    <td><span className="editor-detail-table-menu">⋮</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default EditorDetail; 