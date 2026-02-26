import { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { useAuth } from '../../context/AuthContext';
import '../../styles/admin.css';

const ADMIN_ACCOUNT = {
  id: 'admin-001',
  name: 'Admin User',
  email: 'admin@easycart.com',
  password: 'admin123',
  role: 'admin'
};

export default function AdminProfile() {
  const { user } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || ''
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
      const updatedUser = { ...user, name: formData.name };
      localStorage.setItem('easycart_user', JSON.stringify(updatedUser));
      
      setMessage('Profile updated successfully!');
      setError('');
      setEditMode(false);
      setTimeout(() => location.reload(), 1500);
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

    if (passwordData.currentPassword !== ADMIN_ACCOUNT.password) {
      setError('Current password is incorrect');
      return;
    }

    try {
      ADMIN_ACCOUNT.password = passwordData.newPassword;
      
      setMessage('Password changed successfully!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setShowPasswordForm(false);
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setError('Error changing password');
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <h1>Admin Profile</h1>

        <div className="profile-container">
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar" style={{ backgroundColor: '#3498db' }}>
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <div className="profile-basic">
                <h2>{user?.name}</h2>
                <p className="profile-role">ADMINISTRATOR</p>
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
                      <label>Role:</label>
                      <p>{user?.role.toUpperCase()}</p>
                    </div>
                    <div className="profile-item">
                      <label>Account Type:</label>
                      <p>Admin Account</p>
                    </div>
                  </div>

                  <div className="profile-section">
                    <h3>Admin Permissions</h3>
                    <ul className="permissions-list">
                      <li>✓ View Dashboard</li>
                      <li>✓ Manage Categories</li>
                      <li>✓ Manage Products</li>
                      <li>✓ View Users</li>
                      <li>✓ Manage Queries</li>
                      <li>✓ View Reports</li>
                    </ul>
                  </div>

                  <div className="profile-section">
                    <h3>Admin Settings</h3>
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
                  <div className="form-actions">
                    <button className="btn btn-primary" onClick={handleSaveProfile}>
                      Save Changes
                    </button>
                    <button className="btn btn-secondary" onClick={() => {
                      setEditMode(false);
                      setFormData({ name: user?.name || '' });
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
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
