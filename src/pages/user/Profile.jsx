import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import '../../styles/userPages.css';

export default function Profile() {
  const { user } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem(`easycart_user_details_${user?.id}`);
    const defaultData = {
      name: user?.name || '',
      address: '',
      city: '',
      phone: '',
      pincode: ''
    };
    return saved ? JSON.parse(saved) : defaultData;
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = () => {
    if (!formData.name.trim()) {
      setError('Name cannot be empty');
      return;
    }

    try {
      const users = JSON.parse(localStorage.getItem('easycart_users') || '[]');
      const userIndex = users.findIndex(u => u.email === user?.email);
      
      if (userIndex !== -1) {
        users[userIndex].name = formData.name;
        localStorage.setItem('easycart_users', JSON.stringify(users));
        
        const updatedUser = { ...user, name: formData.name };
        localStorage.setItem('easycart_user', JSON.stringify(updatedUser));
        
        // Save delivery details
        localStorage.setItem(`easycart_user_details_${user?.id}`, JSON.stringify({
          name: formData.name,
          address: formData.address,
          city: formData.city,
          phone: formData.phone,
          pincode: formData.pincode
        }));
        
        setMessage('Profile updated successfully!');
        setError('');
        setEditMode(false);
        setTimeout(() => location.reload(), 1500);
      }
    } catch (err) {
      setError('Error updating profile');
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleChangePassword = () => {
    setError('');
    setMessage('');

    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setError('New password must be at least 6 characters');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const users = JSON.parse(localStorage.getItem('easycart_users') || '[]');
      const userIndex = users.findIndex(u => u.email === user?.email);
      
      if (userIndex !== -1) {
        if (users[userIndex].password !== passwordData.currentPassword) {
          setError('Current password is incorrect');
          return;
        }
        
        users[userIndex].password = passwordData.newPassword;
        localStorage.setItem('easycart_users', JSON.stringify(users));
        
        setMessage('Password changed successfully!');
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setShowPasswordForm(false);
        setTimeout(() => setMessage(''), 2000);
      }
    } catch (err) {
      setError('Error changing password');
    }
  };

  return (
    <div className="user-page">
      <h1>My Profile</h1>

      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <div className="profile-basic">
              <h2>{user?.name}</h2>
              <p className="profile-role">{user?.role.toUpperCase()}</p>
            </div>
          </div>

          {message && <div className="alert alert-success">{message}</div>}
          {error && <div className="alert alert-error">{error}</div>}

          <div className="profile-details">
            {!editMode ? (
              <>
                <div className="profile-section">
                  <h3>Account Information</h3>
                  <div className="profile-item">
                    <label>Full Name:</label>
                    <p>{user?.name}</p>
                  </div>
                  <div className="profile-item">
                    <label>Email Address:</label>
                    <p>{user?.email}</p>
                  </div>
                  <div className="profile-item">
                    <label>Account Type:</label>
                    <p>{user?.role === 'admin' ? 'Admin Account' : 'Regular User'}</p>
                  </div>
                  <div className="profile-item">
                    <label>Member Since:</label>
                    <p>{new Date(user?.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="profile-section">
                  <h3>Delivery Information</h3>
                  <div className="profile-item">
                    <label>Full Address:</label>
                    <p style={{ whiteSpace: 'pre-wrap', minHeight: '60px' }}>
                      {formData.address || 'Not provided'}
                    </p>
                  </div>
                  <div className="profile-item">
                    <label>City:</label>
                    <p>{formData.city || 'Not provided'}</p>
                  </div>
                  <div className="profile-item">
                    <label>Phone Number:</label>
                    <p>{formData.phone || 'Not provided'}</p>
                  </div>
                  <div className="profile-item">
                    <label>Pincode:</label>
                    <p>{formData.pincode || 'Not provided'}</p>
                  </div>
                  <small style={{ color: '#999', display: 'block', marginTop: '10px' }}>
                    💡 Tip: Set your delivery details to auto-fill during checkout
                  </small>
                </div>

                <div className="profile-section">
                  <h3>Account Settings</h3>
                  <button className="btn btn-primary" onClick={() => setEditMode(true)}>
                    Edit Profile
                  </button>
                  <button className="btn btn-secondary" onClick={() => setShowPasswordForm(!showPasswordForm)}>
                    {showPasswordForm ? 'Cancel' : 'Change Password'}
                  </button>
                </div>
              </>
            ) : (
              <div className="profile-section">
                <h3>Edit Profile</h3>
                <div className="form-group">
                  <label htmlFor="name">Full Name:</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleEditChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="address">Full Address:</label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleEditChange}
                    placeholder="Enter your complete address&#10;(Street, Area, Building, etc.)"
                    rows="4"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">City:</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleEditChange}
                      placeholder="Your City"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="pincode">Pincode:</label>
                    <input
                      type="text"
                      id="pincode"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleEditChange}
                      placeholder="Postal Code"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number:</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleEditChange}
                    placeholder="10-digit phone number"
                  />
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary" onClick={handleSaveProfile}>
                    Save Changes
                  </button>
                  <button className="btn btn-secondary" onClick={() => {
                    setEditMode(false);
                    const saved = localStorage.getItem(`easycart_user_details_${user?.id}`);
                    setFormData(saved ? JSON.parse(saved) : {
                      name: user?.name || '',
                      address: '',
                      city: '',
                      phone: '',
                      pincode: ''
                    });
                  }}>
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {showPasswordForm && (
              <div className="profile-section">
                <h3>Change Password</h3>
                <div className="form-group">
                  <label htmlFor="currentPassword">Current Password:</label>
                  <input
                    type="password"
                    id="currentPassword"
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="newPassword">New Password:</label>
                  <input
                    type="password"
                    id="newPassword"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password:</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                  />
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary" onClick={handleChangePassword}>
                    Change Password
                  </button>
                  <button className="btn btn-secondary" onClick={() => {
                    setShowPasswordForm(false);
                    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                  }}>
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="profile-section">
              <h3>Security</h3>
              <p>Two-factor authentication: <strong>Not Enabled</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
