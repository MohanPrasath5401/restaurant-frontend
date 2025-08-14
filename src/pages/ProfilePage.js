import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/ProfilePage.css'; // We will add a small CSS file for animations

const ProfilePage = () => {
  // Get user and loading state from the authentication context
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // While waiting for user data, show a consistent loading message
  if (loading) {
    return <div className="loading"><p>Loading profile...</p></div>;
  }

  // If loading is finished but there's still no user, something's wrong (e.g., invalid token)
  if (!user) {
    return (
      <div className="profile-container text-center">
        <h2 className="text-3xl font-bold mb-4">Could not load profile</h2>
        <p className="text-gray-600">Please <Link to="/login" className="text-orange-500 hover:underline">log in</Link> again.</p>
      </div>
    );
  }

  return (
    <div className="profile-container animation-fade-in">
      <div className="profile-header">
        <h1 className="text-4xl font-bold text-gray-800">Welcome, {user.name}!</h1>
        <p className="text-lg text-gray-500">Manage your account and view your activity.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Account Information Card */}
        <div className="profile-card">
          <h2 className="profile-card-header">
            Account Information
          </h2>
          <div className="space-y-4 p-6">
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-600">Name:</span>
              <span className="font-semibold text-gray-800">{user.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-600">Email:</span>
              <span className="font-semibold text-gray-800">{user.email}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-600">Role:</span>
              <span className="px-3 py-1 text-sm font-semibold rounded-full bg-orange-100 text-orange-800 capitalize">
                {user.role}
              </span>
            </div>
          </div>
        </div>

        {/* Account Activity Card - This will render differently for admins vs users */}
        <div className="profile-card">
          <h2 className="profile-card-header">
            Account Activity
          </h2>
          <div className="p-6">
            {user.role === 'admin' ? (
              // ADMIN VIEW
              <div className="space-y-4">
                <p className="text-gray-600">You have administrative privileges.</p>
                <Link to="/admin/dashboard" className="action-button primary">
                  Go to Admin Dashboard 
                </Link>
              </div>
            ) : (
              // REGULAR USER VIEW
              <div className="space-y-4">
                <p className="text-gray-600">View and manage your recent orders and reservations.</p>
                <div className="flex space-x-4 mt-4">
                  <Link to="/my-orders" className="action-button">
                    View Orders
                  </Link>
                  <Link to="/reservations" className="action-button">
                    View Reservations
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Logout Button */}
      <div className="mt-12 text-center">
        <button onClick={handleLogout} className="navbar-logout-btn">
          Log Out
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;