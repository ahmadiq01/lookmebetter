import React from 'react';
import AdminLayout from '../../../components/AdminLayout/AdminLayout';
import './Orders.css';
import logo from '../../../assets/image 4.svg';
import avatar from '../../../assets/business 1.svg';
import { useNavigate } from 'react-router-dom';

function Orders() {
  const navigate = useNavigate();
  return (
    <AdminLayout title="Orders">
      <div className="admin-orders-content">
        <div className="admin-orders-header-row">
          <h2 className="admin-orders-title">Orders</h2>
          <div className="admin-orders-entries">
            Show
            <select className="admin-orders-entries-select">
              <option>08</option>
              <option>16</option>
              <option>32</option>
            </select>
            entries
          </div>
        </div>
        <table className="admin-orders-table">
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
            {[...Array(8)].map((_, i) => (
              <tr key={i}>
                <td>
                  <span
                    className="admin-order-id-link"
                    style={{
                      cursor: 'pointer',
                    }}
                    onClick={() => navigate('/admin/orders/1')}
                  >
                    #A1023
                  </span>
                </td>
                <td>Sofia Romano</td>
                <td>2025-10-28</td>
                <td>Outdoor,...</td>
                <td>Editing</td>
                <td>Alessandro</td>
                <td>
                  <span className="admin-table-action">⋮</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="admin-orders-table-footer">
          <span>Showing 1 to 8 entries of 100</span>
          <div className="admin-orders-pagination">
            <button className="admin-orders-page-btn" disabled>
              {'<<'}
            </button>
            <button className="admin-orders-page-btn active">1</button>
            <button className="admin-orders-page-btn">{'>>'}</button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Orders;
