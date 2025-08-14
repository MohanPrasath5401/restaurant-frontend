import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/Layout.css';

const Navbar = () => {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Theme persistence similar to the static reference
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const enableDark = saved === 'dark';
    setIsDark(enableDark);
    document.body.classList.toggle('dark', enableDark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.body.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-brand">
          Delizioso
        </Link>
      </div>
      <ul className="navbar-links">
        <li><Link to="/menu">Menu</Link></li>
        <li><Link to="/">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        {token && user ? (
          user.role === 'admin' ? (
            // Admin user links
            <>
              <li><Link to="/admin/dashboard">Admin Dashboard</Link></li>
              <li><Link to="/profile">Profile</Link></li>
              <li><button onClick={handleLogout} className="navbar-logout-btn">Logout</button></li>
            </>
          ) : (
            // Regular user links
            <>
              <li><Link to="/reservations">Reservations</Link></li>
              <li><Link to="/cart">Cart</Link></li>
              <li><Link to="/my-orders">My Orders</Link></li>
              <li><Link to="/profile">Profile</Link></li>
              <li><button onClick={handleLogout} className="navbar-logout-btn">Logout</button></li>
            </>
          )
        ) : (
          // Non-authenticated user links
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        )}
      </ul>
      <button
        className="theme-toggle-btn"
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
        aria-pressed={isDark}
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
    </nav>
  );
};

export default Navbar;