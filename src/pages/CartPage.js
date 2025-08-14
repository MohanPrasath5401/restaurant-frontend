import React, { useState, useEffect } from 'react';
import { getCart, removeItemFromCart } from '../api/cartApi';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/CartPage.css'; // A new CSS file for specific animations and styles

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await getCart();
      setCart(response.data.cart);
    } catch (err) {
      console.error('Failed to fetch cart', err);
      setError('Could not load your shopping cart.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      // Optimistic UI update: remove item from state immediately for a faster feel
      setCart(prevCart => ({
        ...prevCart,
        items: prevCart.items.filter(item => item.product._id !== productId)
      }));
      await removeItemFromCart(productId);
    } catch (error) {
      alert('Failed to remove item. Please refresh and try again.');
      fetchCart(); // Re-fetch cart to correct the state if the API call failed
    }
  };

  const handleProceedToCheckout = () => {
    navigate('/payment');
  };

  if (loading) return <div className="loading"><p>Loading your cart...</p></div>;
  if (error) return <div className="error-message max-w-4xl mx-auto">{error}</div>;

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="cart-container text-center py-16 animation-fade-in">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/menu" className="cta-button cta-button-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }
  
  // Calculate total safely by filtering out items with missing product data
  const validItems = cart.items.filter(item => item && item.product);
  const totalAmount = validItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Your Shopping Cart</h2>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Cart Items Column */}
        <div className="lg:col-span-2 space-y-4">
          {validItems.map((item, index) => (
            <div key={item.product._id} className="cart-item-card" style={{ animationDelay: `${index * 100}ms` }}>
              <img 
                src={`http://localhost:5000${item.product.image}`} 
                alt={item.product.name} 
                className="cart-item-image"
              />
              <div className="flex-grow">
                <h4 className="text-lg font-bold text-gray-800">{item.product.name}</h4>
                <p className="text-orange-500 font-semibold">${item.product.price.toFixed(2)}</p>
              </div>
              <div className="text-center">
                <p className="font-semibold">{item.quantity}</p>
                <p className="text-sm text-gray-500">Quantity</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">${(item.product.price * item.quantity).toFixed(2)}</p>
              </div>
              <button onClick={() => handleRemoveItem(item.product._id)} className="cart-remove-button">
                ×
              </button>
            </div>
          ))}
        </div>
        
        {/* Order Summary Column */}
        <div className="lg:col-span-1">
          <div className="order-summary-card">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-3 mb-4">Order Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Taxes & Fees</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between font-bold text-xl text-gray-800 border-t pt-3 mt-3">
                <span>Total</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={handleProceedToCheckout} className="checkout-btn mt-6">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;