// frontend/src/components/admin/ReservationManager.js
import React, { useState, useEffect } from 'react';
import axios from '../../api/axiosConfig';

const ReservationManager = () => {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchReservations();
    }, []);

    const fetchReservations = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/admin/reservations', {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Sort by pending first, then by date
            const sorted = res.data.data.reservations.sort((a, b) => {
                if (a.status === 'Pending' && b.status !== 'Pending') return -1;
                if (a.status !== 'Pending' && b.status === 'Pending') return 1;
                return new Date(a.reservationDate) - new Date(b.reservationDate);
            });
            setReservations(sorted);
        } catch (err) {
            setError('Failed to fetch reservations.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const token = localStorage.getItem('token');
            await axios.patch(`/api/admin/reservations/${id}`, { status }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Refresh the list to show the change
            fetchReservations();
        } catch (err) {
            alert('Failed to update reservation status.');
        }
    };

    // Helper to get badge colors for different statuses
    const getStatusBadge = (status) => {
        switch (status) {
            case 'Confirmed': return 'bg-green-100 text-green-800';
            case 'Cancelled': return 'bg-red-100 text-red-800';
            default: return 'bg-yellow-100 text-yellow-800';
        }
    };
    
    if (loading) return <p className="text-gray-500">Loading reservations...</p>;
    if (error) return <div className="error-message">{error}</div>;

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Reservations</h2>
            <div className="reservation-list">
                {reservations.length > 0 ? (
                    // Add a safety filter here just in case a whole reservation record is null
                    reservations.filter(res => res).map(res => (
                        <div key={res._id} className="reservation-item border-b py-4">
                            <div className="grid md:grid-cols-4 gap-4 items-center">
                                <div>
                                    {/*
                                        --- THIS IS THE FIX ---
                                        We use Optional Chaining (?.) to safely access nested properties.
                                        If 'res.user' is null, 'res.user?.name' will evaluate to undefined instead of crashing.
                                        The Nullish Coalescing Operator (??) provides a fallback string in that case.
                                    */}
                                    <p className="font-bold text-gray-700">{res.user?.name ?? 'User Not Found'}</p>
                                    <p className="text-sm text-gray-500">{res.user?.email ?? 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="font-semibold">{new Date(res.reservationDate).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
                                    <p className="text-sm text-gray-500">For {res.numberOfGuests} guests</p>
                                </div>
                                <div className="text-center">
                                    <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusBadge(res.status)}`}>
                                        {res.status}
                                    </span>
                                </div>
                                <div className="reservation-actions text-right">
                                    {res.status === 'Pending' && (
                                        <>
                                            <button onClick={() => handleUpdateStatus(res._id, 'Confirmed')} className="confirm-btn">Confirm</button>
                                            <button onClick={() => handleUpdateStatus(res._id, 'Cancelled')} className="cancel-btn">Cancel</button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500 py-8">No reservations found.</p>
                )}
            </div>
        </div>
    );
};

export default ReservationManager;