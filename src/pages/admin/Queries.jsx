import { useState, useEffect, useMemo } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import '../../styles/admin.css';

export default function AdminQueries() {
  const [queries, setQueries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('easycart_queries') || '[]');
    setQueries(stored);
  }, []);

  // Filter queries by search term
  const filteredQueries = useMemo(() => {
    return queries.filter(query =>
      query.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      query.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      query.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      query.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      query.status.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [queries, searchTerm]);

  const handleDelete = (id) => {
    if (window.confirm('Delete this query?')) {
      const updated = queries.filter(q => q.id !== id);
      setQueries(updated);
      localStorage.setItem('easycart_queries', JSON.stringify(updated));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    const updated = queries.map(q => 
      q.id === id ? { ...q, status: newStatus } : q
    );
    setQueries(updated);
    localStorage.setItem('easycart_queries', JSON.stringify(updated));
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <h1>Customer Queries Management</h1>

        <div className="admin-table-section">
          <div style={{ marginBottom: '15px' }}>
            <input
              type="text"
              placeholder="🔍 Search queries by name, email, subject, or message..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                fontSize: '14px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
          </div>

          <h2>All Queries ({filteredQueries.length})</h2>
          {filteredQueries.length === 0 ? (
            <p className="no-data">No queries found</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredQueries.map(query => (
                  <tr key={query.id}>
                    <td>{query.id}</td>
                    <td>{query.name}</td>
                    <td>{query.email}</td>
                    <td>{query.subject}</td>
                    <td className="truncate">{query.message.substring(0, 30)}...</td>
                    <td>
                      <select 
                        value={query.status}
                        onChange={(e) => handleStatusChange(query.id, e.target.value)}
                        className="status-select"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                    <td>{new Date(query.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn btn-small btn-danger"
                        onClick={() => handleDelete(query.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
