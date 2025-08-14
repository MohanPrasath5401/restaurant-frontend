import React, { useState, useEffect } from 'react';
import { getAllProducts } from '../api/productApi';
import { addItemToCart } from '../api/cartApi'; 
import { useNavigate } from 'react-router-dom'; 
import { useAuth } from '../context/AuthContext';
import '../styles/MenuPage.css';

const MenuPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addingProductId, setAddingProductId] = useState(null); 
  const navigate = useNavigate();
  const { user } = useAuth();

  // Hardcoded food items for when no products exist
  const hardcodedProducts = [
    {
      _id: 'hardcoded-1',
      name: 'Spaghetti Carbonara',
      description: 'Classic Roman pasta with pancetta, eggs, and Parmesan cheese. Rich and creamy sauce with perfectly al dente pasta.',
      price: 16.99,
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=500&h=400&fit=crop',
      category: 'Pasta'
    },
    {
      _id: 'hardcoded-2',
      name: 'Margherita Pizza',
      description: 'Traditional Neapolitan pizza with fresh mozzarella, San Marzano tomatoes, and fresh basil. Wood-fired to perfection.',
      price: 18.99,
      image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&h=400&fit=crop',
      category: 'Pizza'
    },
    {
      _id: 'hardcoded-3',
      name: 'Grilled Salmon',
      description: 'Fresh Atlantic salmon grilled with herbs and lemon. Served with seasonal vegetables and garlic mashed potatoes.',
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&h=400&fit=crop',
      category: 'Seafood'
    },
    {
      _id: 'hardcoded-4',
      name: 'Caesar Salad',
      description: 'Crisp romaine lettuce, parmesan cheese, croutons, and our signature Caesar dressing. A classic favorite.',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&h=400&fit=crop',
      category: 'Salad'
    },
    {
      _id: 'hardcoded-5',
      name: 'Tiramisu',
      description: 'Traditional Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream. Light and indulgent.',
      price: 8.99,
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=400&fit=crop',
      category: 'Dessert'
    },
    {
      _id: 'hardcoded-6',
      name: 'Beef Tenderloin',
      description: 'Premium cut beef tenderloin grilled to your preference. Served with roasted vegetables and red wine reduction.',
      price: 32.99,
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&h=400&fit=crop',
      category: 'Main Course'
    }
  ]; 

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getAllProducts();
        if (response && response.data && Array.isArray(response.data.products) && response.data.products.length > 0) {
          setProducts(response.data.products);
        } else {
          setProducts([]);
        }
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError('Failed to fetch products. Please try again later.');
        setProducts([]); // Ensure products is empty array on error
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = async (productId) => {
    if (!user || user.role !== 'user') {
      alert('Please log in as a customer to add items to your cart.');
      navigate('/login');
      return;
    }
    
    setAddingProductId(productId);

    try {
      await addItemToCart({ productId });
    } catch (err) {
      alert('Failed to add item. Please try again.');
      console.error(err);
    } finally {
      setAddingProductId(null);
    }
  };

  if (loading) return <div className="loading"><p>Loading our delicious menu...</p></div>;
  
  // Debug: Log the products state
  console.log('Products state:', products);
  console.log('Products length:', products.length);

  return (
    <div className="menu-container">
      <h2 className="text-5xl font-bold text-center text-gray-800 mb-12 animation-fade-in" style={{ fontFamily: 'Georgia, serif' }}>Our Menu</h2>
      
      {error && (
        <div className="error-message max-w-4xl mx-auto mb-8">
          {error}
          <p className="text-sm mt-2">Showing sample menu items below:</p>
        </div>
      )}
      
      {products.length > 0 ? (
        <div className="product-list">
          {products.map((product, index) => (
            <div 
              key={product._id} 
              className="product-card flex flex-col"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img 
                src={`http://localhost:5000${product.image}`} 
                alt={product.name} 
                className="w-full h-56 object-cover"
              />

              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-3 text-sm">{product.description}</p>
                
                <p className="text-lg font-bold mt-auto pt-4" style={{ color: '#8b0000' }}>${product.price.toFixed(2)}</p>
              </div>
              
              {user && user.role === 'user' && (
                <button 
                  onClick={() => handleAddToCart(product._id)} 
                  disabled={addingProductId === product._id}
                  className="w-full text-white py-3 px-4 font-medium transition-all duration-300 border-none cursor-pointer"
                  style={{ backgroundColor: addingProductId === product._id ? '#666' : '#8b0000' }}
                >
                  {addingProductId === product._id ? 'Adding...' : 'Add to Cart'}
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="product-list">
          <p className="text-center text-gray-500 mb-8 col-span-full">No products added yet. Here are some sample dishes:</p>
          {hardcodedProducts.map((product, index) => (
            <div 
              key={product._id} 
              className="product-card flex flex-col"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-56 object-cover"
              />

              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-3 text-sm">{product.description}</p>
                <span className="text-xs text-gray-500 mb-2">{product.category}</span>
                
                <p className="text-lg font-bold text-orange-500 mt-auto pt-4">${product.price.toFixed(2)}</p>
              </div>
              
              <div className="p-4 bg-gray-100 text-center text-gray-500">
                Sample Item - Not Available for Purchase
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuPage;