import React, { useState } from 'react';
import { Form, Input, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/image 4.svg';
// import { CardElement, useStripe, useElements  } from "@stripe/react-stripe-js";
import './PaymentSetup.css';
import Buttons from '../../components/Button/Button';
import { CreditCardOutlined, LockOutlined } from '@ant-design/icons';

function PaymentSetup() {
  const navigate = useNavigate();
  // const stripe = useStripe();
  // const elements = useElements();
  const [cardType, setCardType] = useState('default');

  // Card detection logic
  const detectCardType = (cardNumber) => {
    const cleanNumber = cardNumber.replace(/\s/g, '');
    
    if (/^4/.test(cleanNumber)) {
      return 'visa';
    } else if (/^5[1-5]/.test(cleanNumber)) {
      return 'mastercard';
    } else if (/^3[47]/.test(cleanNumber)) {
      return 'amex';
    } else if (/^6/.test(cleanNumber)) {
      return 'discover';
    } else if (/^35/.test(cleanNumber)) {
      return 'jcb';
    } else if (/^30[0-5]/.test(cleanNumber) || /^3095/.test(cleanNumber) || /^3[89]/.test(cleanNumber)) {
      return 'diners';
    }
    return 'default';
  };

  // Format card number with spaces
  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e) => {
    const value = e.target.value;
    const formattedValue = formatCardNumber(value);
    const detectedCardType = detectCardType(formattedValue);
    
    setCardType(detectedCardType);
    
    // Update the form field with formatted value
    e.target.value = formattedValue;
  };

  const getCardIcon = () => {
    switch (cardType) {
      case 'visa':
        return <span className="payment-card-icon visa" />;
      case 'mastercard':
        return <span className="payment-card-icon mastercard" />;
      case 'amex':
        return <span className="payment-card-icon amex" />;
      case 'discover':
        return <span className="payment-card-icon discover" />;
      case 'jcb':
        return <span className="payment-card-icon jcb" />;
      case 'diners':
        return <span className="payment-card-icon diners" />;
      default:
        return <CreditCardOutlined style={{ fontSize: '20px', color: '#999' }} />;
    }
  };

  const onFinish = (values) => {
    // You can handle payment logic here if needed
    navigate('/buy-package');
  };

  return (
    <div className="payment-setup-bg">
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
      <div className="payment-setup-card">
        <CreditCardOutlined className="payment-setup-icon" />
        <h2 className="payment-setup-title">Payment Setup Required</h2>
        <div className="payment-setup-desc">
          Please add a payment method to continue using the system
        </div>
        <div className="payment-setup-secure">
          <span className="payment-secure-icon" /><LockOutlined /> Secure Payment
        </div>
        <Form
          className="payment-setup-form"
          layout="vertical"
          onFinish={onFinish}
        >
          <label>Card holder's name</label>
          <Form.Item
            name="cardHolder"
            rules={[
              {
                required: true,
                message: 'Please enter the card holder\'s name',
              },
            ]}
          >
            <Input placeholder="Enter card holder's name" />
          </Form.Item>
          <label>Card number</label>
          <Form.Item
            name="cardNumber"
            rules={[
              { required: true, message: 'Please enter the card number' },
            ]}
          >
              <Input 
                placeholder="1234 5678 9012 3456" 
                maxLength={19}
                onChange={handleCardNumberChange}
                // prefix={getCardIcon()}
              />
          </Form.Item>
            {/* <label>Card number</label>
            <div className="card-element-container">
              <CardElement/>
            </div> */}
          <div className="payment-setup-row">
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label>Expiry Date</label>
              <Form.Item
                name="expiry"
                rules={[
                  { required: true, message: 'Please enter the expiry date' },
                ]}
                style={{ flex: 1 }}
              >
                <Input placeholder="MM/YYYY" maxLength={7} />
              </Form.Item>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label>CVC</label>
              <Form.Item
                name="cvc"
                rules={[{ required: true, message: 'Please enter the CVC' }]}
                style={{ flex: 1 }}
              >
                <Input placeholder="CVC" maxLength={4} />
              </Form.Item>
            </div>
          </div>
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="payment-setup-btn"
            >
              Add Payment Method
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}

export default PaymentSetup;
