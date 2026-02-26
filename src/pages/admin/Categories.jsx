import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { initialCategories } from '../../data/categories';
import '../../styles/admin.css';

export default function AdminCategories() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('easycart_categories');
    if (stored) {
      setCategories(JSON.parse(stored));
    } else {
      setCategories(initialCategories);
      localStorage.setItem('easycart_categories', JSON.stringify(initialCategories));
    }
  }, []);

  // Filter categories by search term
  const filteredCategories = useMemo(() => {
    return categories.filter(cat =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (cat.description && cat.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [categories, searchTerm]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name || formData.name.trim() === '') {
      newErrors.name = 'Category name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Category name must be at least 2 characters';
    } else if (formData.name.trim().length > 50) {
      newErrors.name = 'Category name must not exceed 50 characters';
    }
    
    if (formData.description && formData.description.trim().length > 500) {
      newErrors.description = 'Description must not exceed 500 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddOrUpdate = () => {
    if (!validateForm()) {
      return;
    }

    if (editingId) {
      const updated = categories.map(cat =>
        cat.id === editingId ? { ...cat, ...formData } : cat
      );
      setCategories(updated);
      localStorage.setItem('easycart_categories', JSON.stringify(updated));
      setSuccessMessage('Category updated successfully!');
      setEditingId(null);
    } else {
      const newCategory = {
        id: Date.now(),
        ...formData
      };
      const updated = [...categories, newCategory];
      setCategories(updated);
      localStorage.setItem('easycart_categories', JSON.stringify(updated));
      setSuccessMessage('Category added successfully!');
    }

    setFormData({ name: '', description: '' });
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleEdit = (category) => {
    setFormData(category);
    setEditingId(category.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      const updated = categories.filter(cat => cat.id !== id);
      setCategories(updated);
      localStorage.setItem('easycart_categories', JSON.stringify(updated));
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1>Category Management</h1>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/admin/categories/add')}
          >
            + Add Category
          </button>
        </div>

        <div style={{ marginBottom: '15px', display: 'flex', justifyContent: 'flex-end' }}>
          <input
            type="text"
            placeholder="🔍 Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              maxWidth: '300px',
              padding: '10px',
              fontSize: '14px',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          />
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCategories.map(category => (
              <tr key={category.id}>
                <td>{category.id}</td>
                <td>{category.name}</td>
                <td>{category.description}</td>
                <td className="action-buttons">
                  <button
                    className="btn btn-small btn-info"
                    onClick={() => navigate(`/admin/categories/edit/${category.id}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-small btn-danger"
                    onClick={() => handleDelete(category.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          {filteredCategories.length === 0 && (
            <p style={{ color: '#666', fontSize: '14px' }}>No categories found</p>
          )}
        </div>
      </main>
    </div>
  );
}
