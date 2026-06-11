'use client';

import { useState, useEffect } from 'react';
import { MenuItem, menuService } from '@/lib/services/menuService';
import { useCart } from '@/context/CartContext';
import './menu.css';

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addItem, cartItems } = useCart();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const items = await menuService.getAll();
        setMenuItems(items);
        
        // Extract unique categories
        const uniqueCategories = [
          'all',
          ...Array.from(new Set(items.map((item) => item.category))),
        ];
        setCategories(uniqueCategories);
      } catch (err) {
        setError('Failed to load menu items');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  const filteredItems =
    selectedCategory === 'all'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  if (loading) return <div className="loading">Loading menu...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h1>🍽️ Our Menu</h1>
        <p>Explore our delicious offerings</p>
      </div>

      {/* Category Filter */}
      <div className="category-filter">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${
              selectedCategory === category ? 'active' : ''
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="menu-grid">
        {filteredItems.map((item) => (
          <div key={item.id} className="menu-card">
            <div className="menu-card-image">
              <img
                src={item.image || '/default-food.jpg'}
                alt={item.name}
              />
              {!item.available && <div className="unavailable-badge">Out of Stock</div>}
            </div>
            <div className="menu-card-content">
              <h3>{item.name}</h3>
              <p className="description">{item.description}</p>
              <p className="prep-time">⏱️ {item.preparationTime} mins</p>
              <div className="menu-card-footer">
                <span className="price">₵{item.price}</span>
                <button
                  className="add-btn"
                  onClick={() => addItem(item, 1)}
                  disabled={!item.available}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="cart-summary">
        <h3>Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</h3>
        <a href="/checkout">
          <button className="checkout-btn">Proceed to Checkout</button>
        </a>
      </div>
    </div>
  );
}
