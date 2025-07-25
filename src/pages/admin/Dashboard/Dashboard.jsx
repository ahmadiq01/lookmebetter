import React from 'react';
import AdminLayout from '../../../components/AdminLayout/AdminLayout';
import './Dashboard.css';
import DashboardStats from '../../../components/AdminLayout/DashboardStats';

function Dashboard() {
  return (
    <AdminLayout title="Dashboard">
      <div className="admin-dashboard-content">
        <DashboardStats />
        
        {/* <div className="admin-dashboard-table-section"> */}
          <div className="admin-dashboard-table-header">
            <span>Latest Orders</span>
            <a href="/admin/orders" className="admin-dashboard-table-viewall">View all</a>
          </div>
          <table className="admin-dashboard-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>User Name</th>
                <th>Order Date</th>
                <th>Categories</th>
                <th>Order Status</th>
                <th>Editor</th>
                <th className='td-action'>Action</th>
              </tr>
            </thead>
            <tbody>
              {[...Array(7)].map((_, i) => (
                <tr key={i}>
                  <td>#A1023</td>
                  <td>Sofia Romano</td>
                  <td>2025-10-28</td>
                  <td>Outdoor,...</td>
                  <td>Editing</td>
                  <td>Alessandro</td>
                  <td className='td-action'><span className="admin-table-action">⋮</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        {/* </div> */}
      </div>
    </AdminLayout>
  );
}

export default Dashboard; 