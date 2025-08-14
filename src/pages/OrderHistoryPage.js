import React, { useState, useEffect } from 'react';
import { getMyOrders } from '../api/orderApi';
import '../styles/OrderHistoryPage.css'; // We'll create a small CSS file for animations

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // New state to track which order is currently expanded by the user
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await getMyOrders();
        // Sort orders from newest to oldest
        setOrders(data.orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
      } catch (err) {
        console.error('Failed to fetch orders', err);
        setError('We could not retrieve your order history. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const toggleOrderDetails = (orderId) => {
    // If the clicked order is already expanded, collapse it. Otherwise, expand it.
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Processing': return 'bg-blue-100 text-blue-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800'; // Pending
    }
  };

  if (loading) {
    return <div className="loading"><p>Loading order history...</p></div>;
  }
  
  if (error) {
    return <div className="error-message max-w-4xl mx-auto">{error}</div>;
  }
  
  if (orders.length === 0) {
    return (
      <div className="order-history-container text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">No Orders Yet!</h2>
        <p className="text-gray-600">Looks like you haven't placed any orders with us. Let's change that!</p>
      </div>
    );
  }

  return (
    <div className="order-history-container">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Your Order History</h2>
      
      <div className="space-y-6">
        {orders.map(order => (
          <div key={order._id} className="order-item-card">
            <div 
              className="order-item-header" 
              onClick={() => toggleOrderDetails(order._id)}
            >
              <div className="flex flex-col md:flex-row justify-between w-full text-center md:text-left">
                <div>
                  <span className="font-bold text-gray-800">Order ID:</span>
                  <p className="text-sm text-gray-600 font-mono">{order.orderId || order._id}</p>
                </div>
                <div>
                  <span className="font-bold text-gray-800">Date:</span>
                  <p className="text-sm text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <span className="font-bold text-gray-800">Total:</span>
                  <p className="text-lg font-bold text-orange-500">${order.totalAmount.toFixed(2)}</p>
                </div>
                <div>
                  <span className="font-bold text-gray-800">Status:</span>
                  <p>
                    <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </p>
                </div>
              </div>
              <span className={`collapse-icon ${expandedOrderId === order._id ? 'expanded' : ''}`}>▼</span>
            </div>
            
            {/* Collapsible Section for Order Items */}
            <div className={`order-details ${expandedOrderId === order._id ? 'expanded' : ''}`}>
              <h5 className="font-bold text-gray-700 mt-4 mb-2">Items in this order:</h5>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                {order.items.map(item => (
                  <li key={item.product._id || item.product.name} className="flex justify-between">
                    <span>
                      <span className="font-semibold">{item.product.name}</span> x {item.quantity}
                    </span>
                    <span className="font-semibold text-gray-800">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistoryPage;