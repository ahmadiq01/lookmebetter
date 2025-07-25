import React from 'react';
import { useLocation } from 'react-router-dom';
import './AdminLayout.css';
import logo from '../../assets/image 4.svg';
import avatar from '../../assets/business 1.svg';
import bell from '../../assets/fi_bell.svg';

const AdminLayout = ({ title, children }) => {
    const location = useLocation();
  const navLinks = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Orders', path: '/admin/orders' },
    { label: 'Editors', path: '/admin/editors' },
    { label: 'Campaigns', path: '/admin/compaigns' },
  ];
  return (
    <div className="admin-layout-root">
      <header className="admin-header">
        <div className="admin-header-left">
          <img src={logo} alt="Logo" className="admin-logo" />
          <span className="admin-header-title">{title}</span>
          <button className="admin-header-menu">
            <span className="admin-header-menu-icon">&#9776;</span>
          </button>
        </div>
        <div className="admin-header-right">
          <div className="admin-lang-select">
            <span role="img" aria-label="flag">🇦🇺</span> English <span className="admin-lang-arrow">&#60;</span>
          </div>
          <span></span>
          <button className="admin-header-bell">
            <img src={bell} alt="bell-icon"></img>
          </button>
          <img src={avatar} alt="Admin" className="admin-header-avatar" />
          <span className="admin-header-admin">Admin</span> <span className="admin-lang-arrow">&#60;</span>
        </div>
      </header>
      <aside className="admin-sidebar">
        <nav className="admin-nav">
        {navLinks.map(link => (
        <a
          key={link.path}
          href={link.path}
          className={location.pathname === link.path ? 'active' : ''}
        >
          {link.label}
        </a>
      ))}
        </nav>
      </aside>
      <main className="admin-main">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout; 