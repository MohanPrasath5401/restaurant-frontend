import axios from 'axios';

const API_URL = '/api/contact/';

// Submit the contact us form
export const submitContactForm = async (contactData) => {
    // contactData: { name: '...', email: '...', message: '...' }
    const response = await axios.post(API_URL, contactData);
    return response.data;
};