import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import '../../styles/admin.css';

export default function EditCategory() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const categories = JSON.parse(localStorage.getItem('easycart_categories') || '[]');
    const category = categories.find(c => c.id === parseInt(id));
    
    if (category) {
      setFormData({
        name: category.name,
        description: category.description || ''
      });
    }
    setLoading(false);
  }, [id]);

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const categories = JSON.parse(localStorage.getItem('easycart_categories') || '[]');
      const categoryIndex = categories.findIndex(c => c.id === parseInt(id));
      
      if (categoryIndex !== -1) {
        categories[categoryIndex] = {
          ...categories[categoryIndex],
          name: formData.name.trim(),
          description: formData.description.trim(),
          updatedAt: new Date().toISOString()
        };
        
        localStorage.setItem('easycart_categories', JSON.stringify(categories));
        setSuccessMessage('Category updated successfully!');
        
        setTimeout(() => {
          navigate('/admin/categories');
        }, 1000);
      }
    } catch (error) {
      setErrors({ form: 'Error updating category. Please try again.' });
    }
  };

  if (loading) {
    return (
      <div className="admin-layout">
        <AdminSidebar />
        <main className="admin-main">
          <h1>Loading...</h1>
        </main>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <h1>Edit Category</h1>

        <div className="form-container" style={{ maxWidth: '600px', margin: '30px auto' }}>
          {successMessage && (
            <div className="alert alert-success">{successMessage}</div>
          )}
          {errors.form && (
            <div className="alert alert-error">{errors.form}</div>
          )}

          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="name">Category Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter category name"
                maxLength="50"
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter category description"
                rows="4"
                maxLength="500"
              />
              <small style={{ color: '#666' }}>
                {formData.description.length}/500 characters
              </small>
              {errors.description && <span className="error-message">{errors.description}</span>}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Update Category
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/admin/categories')}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
