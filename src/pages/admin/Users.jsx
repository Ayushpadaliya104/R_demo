import { useState, useEffect, useMemo } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import '../../styles/admin.css';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('easycart_users') || '[]');
    setUsers(stored);
  }, []);

  // Filter users by search term
  const filteredUsers = useMemo(() => {
    return users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <h1>User Management</h1>

        <div className="admin-table-section">
          <div style={{ marginBottom: '15px' }}>
            <input
              type="text"
              placeholder="🔍 Search users by name, email, or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                maxWidth: '400px',
                padding: '10px',
                fontSize: '14px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>

          <h2>Registered Users ({filteredUsers.length})</h2>
          {filteredUsers.length === 0 ? (
            <p className="no-data">No users found</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className="badge badge-user">
                        {user.role.toUpperCase()}
                      </span>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="admin-info-box">
          <h3>ℹ️ User Statistics</h3>
          <ul>
            <li>Total Users: <strong>{users.length}</strong></li>
            <li>Total Admin: <strong>1</strong></li>
            <li>Regular Users: <strong>{users.length}</strong></li>
          </ul>
        </div>
      </main>
    </div>
  );
}
