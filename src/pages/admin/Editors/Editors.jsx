import React from 'react';
import AdminLayout from '../../../components/AdminLayout/AdminLayout';
import './Editors.css';
import logo from '../../../assets/image 4.svg';
import avatar from '../../../assets/professional 1.svg';
import { useNavigate } from 'react-router-dom';

function Editors() {
  const navigate = useNavigate();
  return (
    <AdminLayout title="Editors">
      <div className="editors-content">
        <div className="editors-header-row">
          <h2 className="editors-title">Editors</h2>
          <button className="editors-add-btn">+ Add Employee</button>
        </div>
        <div className="editors-grid">
          {[...Array(8)].map((_, i) => (
            <div className="editor-card" key={i} onClick={() => navigate('/admin/editors/1')} style={{ cursor: 'pointer' }}>
              <div className="editor-avatar-wrapper">
                <img src={avatar} alt="Editor" className="editor-avatar" />
              </div>
              <div className="editor-name">Alessandro</div>
              <span className="editor-card-menu">⋮</span>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export default Editors; 