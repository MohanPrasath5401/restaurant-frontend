import axios from 'axios';

const API_URL = '/api/cart/';

const getConfig = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Get the user's cart
export const getCart = async () => {
  const response = await axios.get(API_URL, getConfig());
  return response.data;
};

// Add an item to the cart
export const addItemToCart = async (itemData) => {
  // itemData should be { productId: '...', quantity: 1 }
  const response = await axios.post(API_URL, itemData, getConfig());
  return response.data;
};

// Remove an item from the cart
export const removeItemFromCart = async (productId) => {
  const response = await axios.delete(API_URL + productId, getConfig());
  return response.data;
};