import React from 'react';
import { useSelector } from 'react-redux';
import './OrderConfirm.css';
import logo from '../../assets/image 4.svg'; // Use your logo asset
import avatar from '../../assets/business 1.svg'; // Replace with your avatar asset
import arrow from '../../assets/SeeMore.svg'; // Remove static import
import Upgradearrow from '../../assets/OutlinedArrow.svg'; // Remove static import

function OrderConfirm() {
  // Get the first uploaded image's preview URL from Redux store
  const previewUrls = useSelector(state => state.photoUpload.previewUrls);
  const orderImg = previewUrls && previewUrls.length > 0 ? previewUrls[0] : '';

  return (
    <div className="order-confirm-root">
      <aside className="order-sidebar">
        <img src={logo} alt="Logo" className="order-logo" />
        <nav className="order-nav">
          <a className="active" href="#">Order in Progress</a>
          <a href="#">Past Orders</a>
          <a href="#">Billing History</a>
        </nav>
      </aside>
      <main className="order-main">
        <header className="order-header">
          <button className="upgrade-btn">
            <img src={Upgradearrow} alt="Arrow"/> Upgrade Plan
          </button>
          <img src={avatar} alt="User" className="order-avatar" />
        </header>
        <h2 className="order-title">Orders in Progress</h2>
        <div className="order-card">
          {orderImg && <img src={orderImg} alt="Order" className="order-card-img" />}
          <button className="see-more-btn">
            See More <img src={arrow} alt="Arrow"/>
          </button>
        </div>
      </main>
    </div>
  );
}

export default OrderConfirm;
