'use client';

import { useState, useEffect } from 'react';
import { MenuItem, menuService } from '@/lib/services/menuService';
import './menu-mgmt.css';

export default function AdminMenuPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    image: '',
    category: '',
    available: true,
    preparationTime: 15,
  });

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const data = await menuService.getAll();
      setItems(data);
    } catch (error) {
      console.error('Error fetching menu items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : name === 'price' || name === 'preparationTime' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await menuService.update(editingId, formData);
      } else {
        await menuService.add(formData);
      }
      fetchMenuItems();
      resetForm();
    } catch (error) {
      console.error('Error saving menu item:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await menuService.delete(id);
        fetchMenuItems();
      } catch (error) {
        console.error('Error deleting menu item:', error);
      }
    }
  };

  const handleEdit = (item: MenuItem) => {
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price,
      image: item.image,
      category: item.category,
      available: item.available,
      preparationTime: item.preparationTime,
    });
    setEditingId(item.id || null);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: 0,
      image: '',
      category: '',
      available: true,
      preparationTime: 15,
    });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading) return <div className="loading">Loading menu items...</div>;

  return (
    <div className="menu-mgmt-container">
      <div className="menu-mgmt-header">
        <h1>🍽️ Menu Management</h1>
        <button
          className="add-item-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add New Item'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="menu-form">
          <div className="form-grid">
            <div className="form-group">
              <label>Item Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Category *</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                placeholder="e.g., Burgers, Pizzas, Drinks"
                required
              />
            </div>
            <div className="form-group">
              <label>Price (₵) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                step="0.01"
                required
              />
            </div>
            <div className="form-group">
              <label>Preparation Time (mins) *</label>
              <input
                type="number"
                name="preparationTime"
                value={formData.preparationTime}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group full-width">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                required
              />
            </div>
            <div className="form-group full-width">
              <label>Image URL</label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleInputChange}
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div className="form-group checkbox">
              <input
                type="checkbox"
                name="available"
                checked={formData.available}
                onChange={handleInputChange}
              />
              <label>Available for order</label>
            </div>
            <button type="submit" className="submit-btn">
              {editingId ? 'Update Item' : 'Add Item'}
            </button>
          </div>
        </form>
      )}

      <div className="items-grid">
        {items.length === 0 ? (
          <p className="no-items">No menu items yet. Add one to get started!</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="item-card">
              {item.image && (
                <img src={item.image} alt={item.name} className="item-image" />
              )}
              <div className="item-content">
                <h3>{item.name}</h3>
                <p className="category">{item.category}</p>
                <p className="description">{item.description}</p>
                <div className="item-meta">
                  <span className="price">₵{item.price}</span>
                  <span className="time">⏱️ {item.preparationTime}m</span>
                  <span className={`availability ${item.available ? 'available' : 'unavailable'}`}>
                    {item.available ? '✓ Available' : '✗ Out of Stock'}
                  </span>
                </div>
                <div className="item-actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => item.id && handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
