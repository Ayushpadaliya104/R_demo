import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { products } from '../../data/products';
import '../../styles/admin.css';

export default function AdminProducts() {
  const navigate = useNavigate();
  const [adminProducts, setAdminProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    image: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('easycart_admin_products');
    if (stored) {
      setAdminProducts(JSON.parse(stored));
    } else {
      setAdminProducts(products);
      localStorage.setItem('easycart_admin_products', JSON.stringify(products));
    }
  }, []);

  // Filter products by search term
  const filteredProducts = useMemo(() => {
    return adminProducts.filter(prod =>
      prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (prod.description && prod.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [adminProducts, searchTerm]);

  const validateForm = () => {
    const newErrors = {};
    
    // Product name validation
    if (!formData.name || formData.name.trim() === '') {
      newErrors.name = 'Product name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Product name must be at least 3 characters';
    } else if (formData.name.trim().length > 100) {
      newErrors.name = 'Product name must not exceed 100 characters';
    }
    
    // Price validation
    if (!formData.price) {
      newErrors.price = 'Price is required';
    } else if (isNaN(parseFloat(formData.price))) {
      newErrors.price = 'Price must be a valid number';
    } else if (parseFloat(formData.price) <= 0) {
      newErrors.price = 'Price must be greater than 0';
    } else if (parseFloat(formData.price) > 1000000) {
      newErrors.price = 'Price seems too high';
    }
    
    // Category validation
    if (!formData.category || formData.category.trim() === '') {
      newErrors.category = 'Category is required';
    }
    
    // Description validation
    if (formData.description && formData.description.trim().length > 500) {
      newErrors.description = 'Description must not exceed 500 characters';
    }
    
    // Image validation
    if (!formData.image || formData.image.trim() === '') {
      newErrors.image = 'Product image is required (upload or paste URL)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddOrUpdate = () => {
    if (!validateForm()) {
      return;
    }

    if (editingId) {
      const updated = adminProducts.map(prod =>
        prod.id === editingId
          ? { ...prod, ...formData, price: parseFloat(formData.price) }
          : prod
      );
      setAdminProducts(updated);
      localStorage.setItem('easycart_admin_products', JSON.stringify(updated));
      setSuccessMessage('Product updated successfully!');
      setEditingId(null);
    } else {
      const newProduct = {
        id: Math.max(...adminProducts.map(p => p.id), 0) + 1,
        ...formData,
        price: parseFloat(formData.price),
        rating: 4.5,
        reviews: 0,
        image: formData.image || 'https://via.placeholder.com/300x200?text=' + formData.name
      };
      const updated = [...adminProducts, newProduct];
      setAdminProducts(updated);
      localStorage.setItem('easycart_admin_products', JSON.stringify(updated));
      setSuccessMessage('Product added successfully!');
    }

    setFormData({ name: '', price: '', category: '', description: '', image: '' });
    setImagePreview('');
    setErrors({});
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
      image: product.image
    });
    setImagePreview(product.image);
    setEditingId(product.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const updated = adminProducts.filter(prod => prod.id !== id);
      setAdminProducts(updated);
      localStorage.setItem('easycart_admin_products', JSON.stringify(updated));
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setFormData({ ...formData, image: url });
    if (url.trim()) {
      setImagePreview(url);
    }
  };

  // Get categories from localStorage
  const getCategories = () => {
    const stored = localStorage.getItem('easycart_categories');
    if (stored) {
      return JSON.parse(stored).map(c => c.name);
    }
    return ['Electronics', 'Accessories', 'Audio'];
  };

  const categories = getCategories();

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1>Product Management</h1>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/admin/products/add')}
          >
            + Add Product
          </button>
        </div>

        <div style={{ marginBottom: '15px', display: 'flex', justifyContent: 'flex-end' }}>
          <input
            type="text"
            placeholder="🔍 Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: '8px 12px',
              fontSize: '14px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              width: '250px',
              maxWidth: '300px'
            }}
          />
        </div>

        <table className="admin-table">
            <thead>
              <tr>
                <th>Photo</th>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product.id}>
                  <td className="table-photo">
                    <img src={product.image} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                  </td>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>₹{product.price}</td>
                  <td>{product.category}</td>
                  <td className="action-buttons">
                    <button
                      className="btn btn-small btn-info"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-small btn-danger"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          {filteredProducts.length === 0 && (
            <p style={{ color: '#666', fontSize: '14px' }}>No products found</p>
          )}
        </div>
      </main>
    </div>
  );
}
