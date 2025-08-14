import React, { useState, useEffect } from 'react';
import { createReservation, getMyReservations } from '../api/reservationApi';
import '../styles/ReservationPage.css'; // The new CSS file for our animations and styles

const ReservationPage = () => {
  const [formData, setFormData] = useState({
    numberOfGuests: 1,
    reservationDate: '',
    specialRequest: '',
  });
  const [myReservations, setMyReservations] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  
  // New state to manage loading for both fetching and submitting
  const [isFetching, setIsFetching] = useState(true); 
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    setIsFetching(true);
    try {
      const { data } = await getMyReservations();
      // Sort reservations so the newest appears first
      const sortedReservations = data.reservations.sort((a, b) => new Date(b.reservationDate) - new Date(a.reservationDate));
      setMyReservations(sortedReservations);
    } catch (err) {
      console.error('Could not fetch reservations');
      setError('Could not retrieve your existing reservations.');
    } finally {
      setIsFetching(false);
    }
  };

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Clear messages when user types
    setMessage('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setIsSubmitting(true);

    // Basic validation to ensure date is in the future
    if (new Date(formData.reservationDate) < new Date()) {
        setError('Please select a future date and time for your reservation.');
        setIsSubmitting(false);
        return;
    }

    try {
      const response = await createReservation(formData);
      setMessage(response.message || 'Your reservation request has been submitted!');
      await fetchReservations(); // Refresh the list of reservations
      setFormData({ numberOfGuests: 1, reservationDate: '', specialRequest: '' }); // Reset form
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to make reservation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const getStatusBadge = (status) => {
    switch(status) {
        case 'Confirmed':
            return 'bg-green-100 text-green-800';
        case 'Cancelled':
            return 'bg-red-100 text-red-800';
        default: // Pending
            return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    // Use the container class from your main stylesheet
    <div className="reservation-container animation-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Your Reservations</h2>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Reservation Form Column */}
        <div className="lg:col-span-2">
          <div className="reservation-form">
            <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-3">Book a New Table</h3>
            {message && <div className="success-message">{message}</div>}
            {error && <div className="error-message">{error}</div>}
            
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label htmlFor="numberOfGuests">Number of Guests</label>
                <input id="numberOfGuests" type="number" name="numberOfGuests" value={formData.numberOfGuests} onChange={onChange} min="1" required />
              </div>
              
              <div>
                <label htmlFor="reservationDate">Date and Time</label>
                <input id="reservationDate" type="datetime-local" name="reservationDate" value={formData.reservationDate} onChange={onChange} required />
              </div>

              <div>
                <label htmlFor="specialRequest">Special Requests (Optional)</label>
                <textarea id="specialRequest" name="specialRequest" value={formData.specialRequest} onChange={onChange} placeholder="e.g., window seat, high chair"></textarea>
              </div>

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Booking...' : 'Book Now'}
              </button>
            </form>
          </div>
        </div>

        {/* Reservations List Column */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-3">Your Upcoming Reservations</h3>
            {isFetching ? (
              <p className="text-gray-500">Loading your reservations...</p>
            ) : myReservations.length > 0 ? (
              <div className="space-y-4">
                {myReservations.map(res => (
                  <div key={res._id} className="reservation-item-card">
                    <div className="flex justify-between items-start">
                        <div>
                            <p><strong>Date:</strong> {new Date(res.reservationDate).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
                            <p><strong>Guests:</strong> {res.numberOfGuests}</p>
                            {res.specialRequest && <p className="text-sm text-gray-500"><strong>Request:</strong> {res.specialRequest}</p>}
                        </div>
                        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusBadge(res.status)}`}>
                            {res.status}
                        </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 py-4">You have no reservations scheduled.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationPage;