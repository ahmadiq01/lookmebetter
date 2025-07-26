import React from 'react';
import './Orders.css';
import AdminLayout from '../../../components/AdminLayout/AdminLayout';
import avatar from '../../../assets/business 1.svg';
import logo from '../../../assets/image 4.svg';

function OrderDetail() {
  return (
    <AdminLayout title="Orders">
        <div className="order-detail-content">
          <div className="order-detail-header-row">
            <h2 className="order-detail-title">Orders #A1023</h2>
            <button className="order-detail-phase-btn">Editing Phase</button>
            <button className="order-detail-send-btn">Send Order</button>
          </div>
          <div className="order-detail-main-row">
            <div className="order-detail-main-left">
              <div className="order-detail-user-card">
                <div className="order-detail-user-avatar">SR</div>
                <div className="order-detail-user-info">
                  <div className="order-detail-user-name">Sofia Romano</div>
                  <div className="order-detail-user-desc">Professional, Outdoor</div>
                </div>
                <button className="order-detail-send-email">Send Email</button>
              </div>
              <div className="order-detail-files-section">
                <div className="order-detail-files-title">Files by Customer (1)</div>
                <div className="order-detail-file-row">
                  <span className="order-detail-file-name">Sofia Romano-Images</span>
                  <span className="order-detail-file-date">2025-10-28</span>
                  <span className="order-detail-file-menu">⋮</span>
                </div>
              </div>
              <div className="order-detail-files-section">
                <div className="order-detail-files-title">Files by Editor</div>
                <div className="order-detail-file empty">No Files Uploaded</div>
              </div>
            </div>
            <div className="order-detail-main-right">
              <div className="order-detail-project-details">
                <div className="order-detail-project-title">Project Details</div>
                <div className="order-detail-project-row"><span>Cost:</span><span>$29</span></div>
                <div className="order-detail-project-row"><span>Package</span><span>Professional</span></div>
                <div className="order-detail-project-row"><span>Cost Type:</span><span>Monthly</span></div>
                <div className="order-detail-project-row"><span>Start Date:</span><span>2025-10-28</span></div>
                <div className="order-detail-project-row"><span>Deadline:</span><span>2025-10-30</span></div>
                <div className="order-detail-project-row"><span>Status</span><span className="order-detail-status editing">Editing</span></div>
              </div>
              <div className="order-detail-assigned-editor">
                <div className="order-detail-assigned-title">Assigned Editor <button className="order-detail-edit-btn">+ Edit</button></div>
                <div className="order-detail-editor-row">
                  <img src={avatar} alt="Editor" className="order-detail-editor-avatar" />
                  <span className="order-detail-editor-name">Alesssandro</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
  );
}

export default OrderDetail; 