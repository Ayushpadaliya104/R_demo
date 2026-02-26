import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/auth.css';
import '../../styles/validation.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const [fieldErrors, setFieldErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const errors = {};
    if (!email.trim()) errors.email = 'email is required';
    else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) errors.email = 'Please enter a valid email address';
    }
    if (!password) errors.password = 'password is required';

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setError('Please fix the errors below');
      setLoading(false);
      return;
    }

    const result = await login(email.trim(), password);

    if (result.success) {
      const name = result.user?.name || email.split('@')[0];
      setSuccessMsg(`Welcome, ${name}! Login successful`);
      setLoading(false);
      // navigate after a short delay so user sees message
      setTimeout(() => navigate('/'), 1000);
    } else {
      setError(result.error);
      setLoading(false);
    }
  };

  const demoLogin = async () => {
    setEmail('admin@easycart.com');
    setPassword('admin123');
    setLoading(true);
    setTimeout(async () => {
      const result = await login('admin@easycart.com', 'admin123');
      if (result.success) {
        const name = result.user?.name || 'Admin';
        setSuccessMsg(`Welcome, ${name}! Login successful`);
        setLoading(false);
        setTimeout(() => navigate('/'), 1000);
      } else {
        setError(result.error || 'Login failed');
        setLoading(false);
      }
    }, 100);
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Login to EasyCart</h1>
        <p className="auth-subtitle">Welcome back! Please login to your account</p>

        {error && <div className="error-message">{error}</div>}
        {successMsg && <div className="success-message">{successMsg}</div>}

        <form onSubmit={handleSubmit} className="auth-form login-form" noValidate>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              id="loginEmail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              data-validation="email"
            />
            {fieldErrors.email && <span className="error-message">{fieldErrors.email}</span>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              id="loginPassword"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              data-validation="password"
            />
            {fieldErrors.password && <span className="error-message">{fieldErrors.password}</span>}
          </div>

          <button type="submit" className="btn btn-primary full-width" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="demo-section">
          <p className="demo-title">Demo Credentials:</p>
          <p className="demo-info">👤 Admin Account</p>
          <p>Email: admin@easycart.com</p>
          <p>Password: admin123</p>
          <button type="button" className="btn btn-secondary full-width" onClick={demoLogin}>
            Use Demo Admin Account
          </button>
        </div>

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/register">Register here</Link></p>
        </div>
      </div>
    </div>
  );
}
