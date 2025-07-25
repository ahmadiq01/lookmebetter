import React from 'react';
import './BuyPackage.css';
import logo from '../../assets/image 4.svg';
import Buttons from '../../components/Button/Button';
import { Dropdown, Button, Menu } from 'antd';
import { MoreOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

function BuyPackage() {
  const navigate = useNavigate();
  const menu = (
    <Menu>
      <Menu.Item key="edit">Edit</Menu.Item>
      <Menu.Item key="delete">Delete</Menu.Item>
    </Menu>
  );

  return (
    <div className="buy-card-container">
      <div className="buy-package-bg">
        <div className="header-row">
          <Buttons
            label={
              <>
                <span style={{ marginRight: '8px' }}>&#8592;</span>Back
              </>
            }
            onClick={() => navigate('/choose-gender')}
            variant="secondary"
          />
          <img src={logo} alt="Classic" />
          <span></span>
        </div>
        <h2 className="buy-title">Payment Confirmation</h2>
        <div className="invoice">
          <div className="buy-details-title">Payment Details</div>
          <div className="buy-card buy-details-card">
            <div className="buy-details-header">
              <div className="buy-details-amount">
                Total Amount
                <br />
                <span>€14.90</span>
              </div>
              <div className="buy-details-date">
                Payment Date
                <br />
                <span>24-jan-2025</span>
              </div>
            </div>

            <div className="buy-details-desc">
              Your current charges are according to your selected package.
            </div>
            <table className="buy-details-table">
              <thead>
                <tr>
                  <th>Package</th>
                  <th>Total Photos</th>
                  <th>Package Type</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Casual & Lifestyle</td>
                  <td>10+5</td>
                  <td>Basic</td>
                  <td>€14.90</td>
                </tr>
              </tbody>
            </table>
            <div className="buy-details-summary">
              <div>
                Sub Total <span>€14.90</span>
              </div>
              <div>
                Tax (2%) <span>€1</span>
              </div>
              <div className="buy-details-total">
                Total <span>$51</span>
              </div>
            </div>
          </div>
          <div className="buy-card buy-method-card">
            <div className="buy-method-header">
              <div className="buy-method-title">Payment Method</div>
              <button className="buy-add-method">Add Payment Method</button>
            </div>
            <div className="buy-method-desc">
              The payment will be automatically charged once you click Buy
              Package.
            </div>
            <div className="buy-method-option selected">
              <div className="buy-method-left">
                <input type="radio" checked readOnly />
                <span className="buy-method-card-icon" />
              </div>
              <div className="buy-method-card-info">
                <div className="buy-method-card-title">
                  Master ending in 8245
                </div>
                <div className="buy-method-card-expiry">Expiry 02/28</div>
                <span className="buy-method-card-default">Default</span>
              </div>
              <Dropdown
                overlay={menu}
                trigger={['click']}
                placement="bottomRight"
              >
                <Button
                  type="text"
                  icon={<MoreOutlined style={{ fontSize: 22 }} />}
                  className="buy-method-card-menu"
                />
              </Dropdown>
            </div>
          </div>
          <div className="buy-package-btn-row">
            <button
              className="buy-package-btn"
              onClick={() =>
                navigate('/upload-photo', { state: { fromBuyPackage: true } })
              }
            >
              Buy Package
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BuyPackage;
