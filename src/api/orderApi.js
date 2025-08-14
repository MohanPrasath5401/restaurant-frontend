import axios from 'axios';

const API_URL = '/api/orders/';

const getConfig = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
};

// Create an order from the cart (checkout)
export const checkout = async (paymentData) => {
    const response = await axios.post(API_URL + 'checkout', paymentData, getConfig()); // Empty body for this request
    return response.data;
};

// Get the user's past orders
export const getMyOrders = async () => {
    const response = await axios.get(API_URL + 'my-orders', getConfig());
    return response.data;
}