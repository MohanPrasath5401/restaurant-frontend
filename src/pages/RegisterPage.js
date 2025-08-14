import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // To check if user is already logged in
import { register } from '../api/authApi';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); // To handle loading state for the button
  const navigate = useNavigate();
  const { user } = useAuth(); // Get the user to check auth status

  // Redirect if user is already logged in
  useEffect(() => {
    if (user) {
      navigate('/profile'); // Redirect to profile or home if logged in
    }
  }, [user, navigate]);

  const { name, email, number, password } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Clear error on new input
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Basic frontend validation for password length
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      setLoading(false);
      return;
    }
    
    try {
      await register({ name, email, number, password });
      // On successful registration, AuthContext will handle the login state update.
      // Then, we navigate to a welcome or profile page.
      alert('Registration successful! Welcome.');
      navigate('/profile'); 
    } catch (err) {
      // Use the error message from the backend API if available
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  // Don't render the form if the user is logged in and about to be redirected
  if (user) return null;

  return (
    // We use the CSS classes from your existing styles.css file
    <div className="register-container animation-fade-in">
      <h2>Create Your Account</h2>
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={onSubmit} className="register-form">
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={onChange}
            placeholder="John Doe"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={onChange}
            placeholder="you@example.com"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="number">Phone Number</label>
          <input
            type="tel"
            id="number"
            name="number"
            value={number}
            onChange={onChange}
            placeholder="Your contact number"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={onChange}
            placeholder="6+ characters"
            minLength="6"
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Create Account'}
        </button>
      </form>
      
      <div className="auth-links">
        <p>
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;