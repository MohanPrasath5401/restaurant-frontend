// frontend/src/pages/AdminDashboardPage.js

import React, { useState } from 'react';
import ProductManager from '../components/admin/ProductManager';
import ReservationManager from '../components/admin/ReservationManager';
import '../styles/AdminDashboard.css'; // Import our new single stylesheet

const AdminDashboardPage = () => {
    // State to manage which tab is currently active
    const [activeTab, setActiveTab] = useState('products');

    return (
        // Using your .admin-dashboard and .content-wrapper classes for a consistent layout
        <div className="admin-dashboard">
            <div className="content-wrapper">
                <h1 
                  className="text-4xl font-bold text-center text-gray-800 mb-8" 
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                    Admin Dashboard
                </h1>

                {/* The main card container for the dashboard content */}
                <div className="admin-card">

                    {/* Tab Navigation */}
                    <div className="admin-tabs">
                        <div 
                          className={`admin-tab ${activeTab === 'products' ? 'active' : ''}`}
                          onClick={() => setActiveTab('products')}
                        >
                            Product Management
                        </div>
                        <div 
                          className={`admin-tab ${activeTab === 'reservations' ? 'active' : ''}`}
                          onClick={() => setActiveTab('reservations')}
                        >
                            Reservation Management
                        </div>
                    </div>

                    {/* Tab Content - Conditionally render the active component */}
                    <div className="admin-tab-content">
                        {activeTab === 'products' && <ProductManager />}
                        {activeTab === 'reservations' && <ReservationManager />}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboardPage;