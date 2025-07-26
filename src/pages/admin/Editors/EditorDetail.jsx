import React from 'react';
import './Editors.css';
import AdminLayout from '../../../components/AdminLayout/AdminLayout';
import logo from '../../../assets/image 4.svg';
import avatar from '../../../assets/professional 1.svg';

function EditorDetail() {
  return (
    <AdminLayout title="Editors">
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
            <div>
              <span>Phone:</span> <a href="tel:123456789">1.234.567,89</a>
            </div>
            <div>
              <span>Email:</span>{' '}
              <a href="mailto:alessandro@gmail.com">alessandro@gmail.com</a>
            </div>
            <div>
              <span>ID:</span> 015
            </div>
            <div>
              <span>Experience:</span> 5 Years
            </div>
            <div>
              <span>Gender:</span> Female
            </div>
          </div>
        </div>
        <div className="editor-detail-tabs">
          <button className="editor-detail-tab active">
            Order In-Progress
          </button>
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
              {[1, 2, 3].map((row) => (
                <tr key={row}>
                  <td>#A1023</td>
                  <td>Sofia Romano</td>
                  <td>2025-10-28</td>
                  <td>Outdoor,...</td>
                  <td>Editing</td>
                  <td>Alessandro</td>
                  <td>
                    <span className="editor-detail-table-menu">⋮</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export default EditorDetail;
