import React, { useState, useEffect } from 'react'; // 1. Import useEffect
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from '../api/axiosConfig';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  // 2. Get the 'user' object from the context, which tells us if someone is logged in
  const { login, user } = useAuth(); 

  const { email, password } = formData;

  // --- 3. This 'useEffect' is the key to automatic redirection ---
  // It runs once when the component loads, and again if the 'user' object changes.
  useEffect(() => {
    // If the 'user' object exists, it means we are already logged in.
    if (user) {
      // For a better user experience, we can redirect based on role.
      if (user.role === 'admin') {
        navigate('/admin/dashboard', { replace: true }); // Redirect admins to their dashboard
      } else {
        navigate('/profile', { replace: true }); // Redirect regular users to their profile
      }
    }
    // The `replace: true` option is good practice to prevent the user from clicking "back" to the login page.
  }, [user, navigate]); // The effect depends on the user object

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('/api/auth/login', { email, password });
      
      if (response.data.token) {
        // Use the login function from AuthContext. 
        // This will update the global 'user' state, which will trigger the useEffect above to handle the redirect.
        login(response.data.token);
      } else {
        setError('Login failed - no token received');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // While the initial authentication check is happening, we can render nothing to prevent
  // a brief "flash" of the login form if the user is already logged in.
  if (user) {
    return null;
  }

  return (
    <div className="login-container">
      <h2>Login</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={onSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={onChange}
            placeholder="Enter your email"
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
            placeholder="Enter your password"
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <div className="auth-links">
        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
        <p>
          <Link to="/forgot-password">Forgot your password?</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;