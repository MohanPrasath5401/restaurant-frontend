import axios from 'axios';

const API_URL = '/api/reservations/';

const getConfig = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Create a new reservation
export const createReservation = async (reservationData) => {
  // reservationData: { numberOfGuests: 2, reservationDate: '...' }
  const response = await axios.post(API_URL, reservationData, getConfig());
  return response.data;
};

// Get the user's reservations
export const getMyReservations = async () => {
  const response = await axios.get(API_URL, getConfig());
  return response.data;
};