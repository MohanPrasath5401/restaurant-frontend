import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkout } from '../api/orderApi';
import '../styles/PaymentPage.css'; // We'll add a few animation classes here

const PaymentPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const response = await checkout({ paymentMethod });
      
      setOrderDetails(response.data);
      setOrderSuccess(true);
    } catch (error) {
      alert(error.response?.data?.message || 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoToOrders = () => {
    navigate('/my-orders');
  };

  // --- SUCCESS SCREEN ---
  if (orderSuccess && orderDetails) {
    return (
      <div className="payment-container animation-fade-in text-center">
        <div className="bg-green-100 p-6 rounded-lg mb-6 border border-green-200">
          <h2 className="text-3xl font-bold text-green-800">Order Placed Successfully! 🎉</h2>
          <p className="text-gray-600">Thank you for choosing Delizioso.</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md mb-6 text-left">
          <h3 className="text-xl font-bold text-gray-800 border-b pb-2 mb-4">Order Summary</h3>
          <p><strong>Order ID:</strong> <span className="font-mono text-gray-600">{orderDetails.orderId}</span></p>
          <p><strong>Payment Method:</strong> <span className="font-semibold text-orange-500">{paymentMethod.toUpperCase()}</span></p>
          <p><strong>Total Amount:</strong> <span className="font-bold text-xl">${orderDetails.total}</span></p>
        </div>

        <button onClick={handleGoToOrders} className="checkout-btn">
          View All Orders
        </button>
      </div>
    );
  }

  // --- PAYMENT FORM ---
  return (
    <div className="payment-container animation-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Checkout</h2>
      <div className="payment-form">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Select Payment Method</h3>
        <div className="payment-method-selector">
          <label className={`payment-method-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
            <input type="radio" value="card" checked={paymentMethod === 'card'} onChange={(e) => setPaymentMethod(e.target.value)} />
            <span>💳 Card Payment</span>
          </label>
          <label className={`payment-method-option ${paymentMethod === 'upi' ? 'selected' : ''}`}>
            <input type="radio" value="upi" checked={paymentMethod === 'upi'} onChange={(e) => setPaymentMethod(e.target.value)} />
            <span>📱 UPI</span>
          </label>
          <label className={`payment-method-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
            <input type="radio" value="cod" checked={paymentMethod === 'cod'} onChange={(e) => setPaymentMethod(e.target.value)} />
            <span>💵 Cash on Delivery</span>
          </label>
        </div>

        <form onSubmit={handleSubmit} className="mt-6">
          <div className="payment-details-container">
            {paymentMethod === 'card' && (
              <div className="form-fields-container animation-slide-in">
                <div className="form-group">
                  <label htmlFor="cardNumber">Card Number</label>
                  <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} maxLength="19" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="form-group">
                    <label htmlFor="expiryDate">Expiry Date</label>
                    <input type="text" id="expiryDate" placeholder="MM/YY" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} maxLength="5" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cvv">CVV</label>
                    <input type="text" id="cvv" placeholder="123" value={cvv} onChange={(e) => setCvv(e.target.value)} maxLength="3" required />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="form-fields-container animation-slide-in">
                <div className="form-group">
                  <label htmlFor="upiId">UPI ID</label>
                  <input type="text" id="upiId" placeholder="yourname@bank" value={upiId} onChange={(e) => setUpiId(e.target.value)} required />
                </div>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="form-fields-container animation-slide-in">
                <div className="bg-orange-50 text-orange-700 p-4 rounded-lg">
                  <p>You can pay with cash when your order is delivered. Please have the exact amount ready.</p>
                </div>
              </div>
            )}
          </div>
          <button type="submit" disabled={loading} className="checkout-btn mt-6">
            {loading ? 'Processing...' : `Place Order & Pay`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentPage;